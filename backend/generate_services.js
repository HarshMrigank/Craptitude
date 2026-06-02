const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'src', 'main', 'java', 'com', 'craptitude');

const files = {
  'service/AuthService.java': `package com.craptitude.service;
import com.craptitude.dto.request.LoginRequest;
import com.craptitude.dto.request.RegisterRequest;
import com.craptitude.dto.response.AuthResponse;
import com.craptitude.entity.User;
import com.craptitude.exception.BadRequestException;
import com.craptitude.repository.UserRepository;
import com.craptitude.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private AuthenticationManager authenticationManager;
    @Autowired private JwtTokenProvider tokenProvider;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new BadRequestException("Username is already taken!");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email is already in use!");
        }
        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        userRepository.save(user);

        return authenticateAndGenerateToken(request.getUsername(), request.getPassword());
    }

    public AuthResponse login(LoginRequest request) {
        return authenticateAndGenerateToken(request.getUsername(), request.getPassword());
    }

    private AuthResponse authenticateAndGenerateToken(String username, String password) {
        Authentication auth = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(username, password));
        String jwt = tokenProvider.generateToken(auth);
        User user = userRepository.findByUsername(username).orElseThrow();
        return new AuthResponse(jwt, user.getId(), user.getUsername(), user.getEmail());
    }
}`,

  'service/QuestionService.java': `package com.craptitude.service;
import com.craptitude.entity.Question;
import com.craptitude.enums.Difficulty;
import com.craptitude.enums.Topic;
import com.craptitude.repository.QuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class QuestionService {
    @Autowired private QuestionRepository questionRepository;
    
    public List<Question> getQuestions(String topicStr, String difficultyStr) {
        if (topicStr != null && difficultyStr != null) {
            return questionRepository.findByTopicAndDifficulty(Topic.valueOf(topicStr.toUpperCase()), Difficulty.valueOf(difficultyStr.toUpperCase()));
        } else if (topicStr != null) {
            return questionRepository.findByTopic(Topic.valueOf(topicStr.toUpperCase()));
        } else if (difficultyStr != null) {
            return questionRepository.findByDifficulty(Difficulty.valueOf(difficultyStr.toUpperCase()));
        }
        return questionRepository.findAll();
    }
}`,

  'service/TestService.java': `package com.craptitude.service;
import com.craptitude.entity.Test;
import com.craptitude.repository.TestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TestService {
    @Autowired private TestRepository testRepository;
    public List<Test> getAllTests() {
        return testRepository.findAll();
    }
}`,

  'service/AttemptService.java': `package com.craptitude.service;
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
}`,
  
  'service/DashboardService.java': `package com.craptitude.service;
import com.craptitude.entity.Result;
import com.craptitude.entity.User;
import com.craptitude.repository.ResultRepository;
import com.craptitude.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class DashboardService {
    @Autowired private ResultRepository resultRepository;
    @Autowired private UserRepository userRepository;
    
    public Map<String, Object> getDashboardStats(String username) {
        User user = userRepository.findByUsername(username).orElseThrow();
        List<Result> results = resultRepository.findByUserId(user.getId());
        
        int testsTaken = results.size();
        int totalScore = results.stream().mapToInt(Result::getScore).sum();
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("testsTaken", testsTaken);
        stats.put("totalScore", totalScore);
        stats.put("recentResults", results.stream().limit(5).toList());
        
        return stats;
    }
}`
};

for (const [relPath, content] of Object.entries(files)) {
    const fullPath = path.join(baseDir, relPath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content);
}
console.log('Services created successfully!');
