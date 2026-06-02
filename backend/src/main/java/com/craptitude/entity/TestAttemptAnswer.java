package com.craptitude.entity;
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
}