package com.craptitude.service;
import com.craptitude.dto.request.AnswerRequest;
import com.craptitude.dto.request.SubmitAttemptRequest;
import com.craptitude.entity.*;
import com.craptitude.enums.AttemptStatus;
import com.craptitude.exception.ResourceNotFoundException;
import com.craptitude.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;

@Service
public class AttemptService {
    @Autowired private TestAttemptRepository attemptRepository;
    @Autowired private TestRepository testRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private QuestionRepository questionRepository;
    @Autowired private TestAttemptAnswerRepository answerRepository;
    @Autowired private ResultRepository resultRepository;

    public TestAttempt startAttempt(Long testId, String username) {
        User user = userRepository.findByUsername(username).orElseThrow(() -> new ResourceNotFoundException("User not found"));
        com.craptitude.entity.Test test = testRepository.findById(testId).orElseThrow(() -> new ResourceNotFoundException("Test not found"));
        
        TestAttempt attempt = new TestAttempt();
        attempt.setUser(user);
        attempt.setTest(test);
        return attemptRepository.save(attempt);
    }

    public Result submitAttempt(Long attemptId, SubmitAttemptRequest request, String username) {
        TestAttempt attempt = attemptRepository.findById(attemptId).orElseThrow(() -> new ResourceNotFoundException("Attempt not found"));
        if (!attempt.getUser().getUsername().equals(username)) {
            throw new ResourceNotFoundException("Unauthorized to submit this attempt");
        }
        
        attempt.setStatus(AttemptStatus.SUBMITTED);
        attempt.setSubmittedAt(LocalDateTime.now());
        attempt.setTimeTakenSeconds(request.getTimeTakenSeconds());
        attemptRepository.save(attempt);
        
        int score = 0, correct = 0, wrong = 0, unattempted = 0;
        
        for (AnswerRequest ansReq : request.getAnswers()) {
            Question q = questionRepository.findById(ansReq.getQuestionId()).orElseThrow();
            TestAttemptAnswer answer = new TestAttemptAnswer();
            answer.setAttempt(attempt);
            answer.setQuestion(q);
            answer.setSelectedOption(ansReq.getSelectedOption());
            answer.setTimeSpentSeconds(ansReq.getTimeSpentSeconds());
            answer.setIsMarkedReview(ansReq.getIsMarkedReview());
            
            if (ansReq.getSelectedOption() == null || ansReq.getSelectedOption().isEmpty()) {
                unattempted++;
                answer.setIsCorrect(false);
            } else if (ansReq.getSelectedOption().equals(q.getCorrectOption())) {
                correct++;
                score += 1;
                answer.setIsCorrect(true);
            } else {
                wrong++;
                answer.setIsCorrect(false);
            }
            answerRepository.save(answer);
        }
        
        Result result = new Result();
        result.setAttempt(attempt);
        result.setUser(attempt.getUser());
        result.setScore(score);
        result.setTotalMarks(attempt.getTest().getTotalQuestions());
        result.setCorrectCount(correct);
        result.setWrongCount(wrong);
        result.setUnattemptedCount(unattempted);
        result.setTimeTakenSeconds(request.getTimeTakenSeconds());
        result.setAccuracy(correct + wrong > 0 ? ((double) correct / (correct + wrong)) * 100 : 0.0);
        
        return resultRepository.save(result);
    }

    public Result getResult(Long attemptId, String username) {
        Result res = resultRepository.findByAttemptId(attemptId);
        if (res == null) throw new ResourceNotFoundException("Result not found");
        if (!res.getUser().getUsername().equals(username)) throw new ResourceNotFoundException("Unauthorized");
        return res;
    }
}