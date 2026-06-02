const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'src', 'main', 'java', 'com', 'craptitude');

const files = {
  'enums/Role.java': `package com.craptitude.enums;
public enum Role { USER, ADMIN }`,
  'enums/Topic.java': `package com.craptitude.enums;
public enum Topic { QUANTITATIVE, LOGICAL, VERBAL, DATA_INTERPRETATION, MIXED }`,
  'enums/Difficulty.java': `package com.craptitude.enums;
public enum Difficulty { EASY, MEDIUM, HARD }`,
  'enums/TestType.java': `package com.craptitude.enums;
public enum TestType { PRACTICE, ASSESSMENT }`,
  'enums/AttemptStatus.java': `package com.craptitude.enums;
public enum AttemptStatus { IN_PROGRESS, SUBMITTED, AUTO_SUBMITTED }`,

  'entity/User.java': `package com.craptitude.entity;
import com.craptitude.enums.Role;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "users")
public class User {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique = true, nullable = false)
    private String username;
    @Column(unique = true, nullable = false)
    private String email;
    @Column(nullable = false)
    private String password;
    @Enumerated(EnumType.STRING)
    private Role role = Role.USER;
    private LocalDateTime createdAt = LocalDateTime.now();
}`,

  'entity/Question.java': `package com.craptitude.entity;
import com.craptitude.enums.Topic;
import com.craptitude.enums.Difficulty;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "questions")
public class Question {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Enumerated(EnumType.STRING)
    private Topic topic;
    @Enumerated(EnumType.STRING)
    private Difficulty difficulty;
    @Column(columnDefinition = "TEXT")
    private String questionText;
    private String optionA;
    private String optionB;
    private String optionC;
    private String optionD;
    private String correctOption;
    @Column(columnDefinition = "TEXT")
    private String explanation;
    private LocalDateTime createdAt = LocalDateTime.now();
}`,

  'entity/Test.java': `package com.craptitude.entity;
import com.craptitude.enums.Topic;
import com.craptitude.enums.TestType;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "tests")
public class Test {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    @Enumerated(EnumType.STRING)
    private Topic topic;
    @Enumerated(EnumType.STRING)
    private TestType testType;
    private Integer durationMinutes;
    private Integer totalQuestions;
    private LocalDateTime createdAt = LocalDateTime.now();
}`,

  'entity/TestAttempt.java': `package com.craptitude.entity;
import com.craptitude.enums.AttemptStatus;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "test_attempts")
public class TestAttempt {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne @JoinColumn(name = "user_id")
    private User user;
    @ManyToOne @JoinColumn(name = "test_id")
    private Test test;
    private LocalDateTime startedAt = LocalDateTime.now();
    private LocalDateTime submittedAt;
    @Enumerated(EnumType.STRING)
    private AttemptStatus status = AttemptStatus.IN_PROGRESS;
    private Integer timeTakenSeconds = 0;
}`,

  'entity/TestAttemptAnswer.java': `package com.craptitude.entity;
import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "test_attempt_answers")
public class TestAttemptAnswer {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne @JoinColumn(name = "attempt_id")
    private TestAttempt attempt;
    @ManyToOne @JoinColumn(name = "question_id")
    private Question question;
    private String selectedOption;
    private Boolean isMarkedReview = false;
    private Boolean isCorrect = false;
    private Integer timeSpentSeconds = 0;
}`,

  'entity/Result.java': `package com.craptitude.entity;
import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "results")
public class Result {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @OneToOne @JoinColumn(name = "attempt_id", unique = true)
    private TestAttempt attempt;
    @ManyToOne @JoinColumn(name = "user_id")
    private User user;
    private Integer score = 0;
    private Integer totalMarks = 0;
    private Double accuracy = 0.0;
    private Integer correctCount = 0;
    private Integer wrongCount = 0;
    private Integer unattemptedCount = 0;
    private Integer timeTakenSeconds = 0;
    private Double percentile = 0.0;
}`,

  'repository/UserRepository.java': `package com.craptitude.repository;
import com.craptitude.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
    Boolean existsByUsername(String username);
    Boolean existsByEmail(String email);
}`,

  'repository/QuestionRepository.java': `package com.craptitude.repository;
import com.craptitude.entity.Question;
import com.craptitude.enums.Topic;
import com.craptitude.enums.Difficulty;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuestionRepository extends JpaRepository<Question, Long> {
    List<Question> findByTopic(Topic topic);
    List<Question> findByDifficulty(Difficulty difficulty);
    List<Question> findByTopicAndDifficulty(Topic topic, Difficulty difficulty);
}`,

  'repository/TestRepository.java': `package com.craptitude.repository;
import com.craptitude.entity.Test;
import com.craptitude.enums.Topic;
import com.craptitude.enums.TestType;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TestRepository extends JpaRepository<Test, Long> {
    List<Test> findByTopic(Topic topic);
    List<Test> findByTestType(TestType testType);
}`,

  'repository/TestAttemptRepository.java': `package com.craptitude.repository;
import com.craptitude.entity.TestAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TestAttemptRepository extends JpaRepository<TestAttempt, Long> {
    List<TestAttempt> findByUserId(Long userId);
}`,

  'repository/TestAttemptAnswerRepository.java': `package com.craptitude.repository;
import com.craptitude.entity.TestAttemptAnswer;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TestAttemptAnswerRepository extends JpaRepository<TestAttemptAnswer, Long> {
    List<TestAttemptAnswer> findByAttemptId(Long attemptId);
}`,

  'repository/ResultRepository.java': `package com.craptitude.repository;
import com.craptitude.entity.Result;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ResultRepository extends JpaRepository<Result, Long> {
    List<Result> findByUserId(Long userId);
    Result findByAttemptId(Long attemptId);
}`
};

for (const [relPath, content] of Object.entries(files)) {
    const fullPath = path.join(baseDir, relPath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content);
}
console.log('Entities and repositories created successfully!');
