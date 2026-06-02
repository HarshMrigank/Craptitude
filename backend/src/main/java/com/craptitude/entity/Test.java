package com.craptitude.entity;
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
}