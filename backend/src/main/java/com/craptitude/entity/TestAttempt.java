package com.craptitude.entity;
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
}