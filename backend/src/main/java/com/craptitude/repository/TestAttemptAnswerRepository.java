package com.craptitude.repository;
import com.craptitude.entity.TestAttemptAnswer;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TestAttemptAnswerRepository extends JpaRepository<TestAttemptAnswer, Long> {
    List<TestAttemptAnswer> findByAttemptId(Long attemptId);
}