package com.craptitude.controller;
import com.craptitude.dto.request.SubmitAttemptRequest;
import com.craptitude.entity.Result;
import com.craptitude.entity.TestAttempt;
import com.craptitude.service.AttemptService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/attempts")
public class AttemptController {
    @Autowired private AttemptService attemptService;
    
    @PostMapping("/{testId}/start")
    public ResponseEntity<TestAttempt> startAttempt(@PathVariable Long testId, Authentication auth) {
        return ResponseEntity.ok(attemptService.startAttempt(testId, auth.getName()));
    }
    
    @PostMapping("/{id}/submit")
    public ResponseEntity<Result> submitAttempt(@PathVariable Long id, @RequestBody SubmitAttemptRequest request, Authentication auth) {
        return ResponseEntity.ok(attemptService.submitAttempt(id, request, auth.getName()));
    }
    
    @GetMapping("/{id}/result")
    public ResponseEntity<Result> getResult(@PathVariable Long id, Authentication auth) {
        return ResponseEntity.ok(attemptService.getResult(id, auth.getName()));
    }
}