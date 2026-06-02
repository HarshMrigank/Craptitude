package com.craptitude.dto.request;
import lombok.Data;
@Data
public class AnswerRequest {
    private Long questionId;
    private String selectedOption;
    private Boolean isMarkedReview;
    private Integer timeSpentSeconds;
}