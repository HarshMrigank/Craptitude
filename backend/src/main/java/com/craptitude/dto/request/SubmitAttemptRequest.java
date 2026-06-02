package com.craptitude.dto.request;
import lombok.Data;
import java.util.List;
@Data
public class SubmitAttemptRequest {
    private List<AnswerRequest> answers;
    private Integer timeTakenSeconds;
}