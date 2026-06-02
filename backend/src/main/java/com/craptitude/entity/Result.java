package com.craptitude.entity;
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
}