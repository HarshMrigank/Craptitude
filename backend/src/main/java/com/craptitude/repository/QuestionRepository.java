package com.craptitude.repository;
import com.craptitude.entity.Question;
import com.craptitude.enums.Topic;
import com.craptitude.enums.Difficulty;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuestionRepository extends JpaRepository<Question, Long> {
    List<Question> findByTopic(Topic topic);
    List<Question> findByDifficulty(Difficulty difficulty);
    List<Question> findByTopicAndDifficulty(Topic topic, Difficulty difficulty);
}