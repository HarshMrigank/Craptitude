package com.craptitude.entity;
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
}