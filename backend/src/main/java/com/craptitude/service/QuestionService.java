package com.craptitude.service;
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
}