const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'src', 'main', 'java', 'com', 'craptitude');

const files = {
  'controller/AuthController.java': `package com.craptitude.controller;
import com.craptitude.dto.request.LoginRequest;
import com.craptitude.dto.request.RegisterRequest;
import com.craptitude.dto.response.AuthResponse;
import com.craptitude.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired private AuthService authService;
    
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }
    
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}`,

  'controller/QuestionController.java': `package com.craptitude.controller;
import com.craptitude.entity.Question;
import com.craptitude.service.QuestionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {
    @Autowired private QuestionService questionService;
    
    @GetMapping
    public ResponseEntity<List<Question>> getQuestions(
            @RequestParam(required = false) String topic,
            @RequestParam(required = false) String difficulty) {
        return ResponseEntity.ok(questionService.getQuestions(topic, difficulty));
    }
}`,

  'controller/TestController.java': `package com.craptitude.controller;
import com.craptitude.entity.Test;
import com.craptitude.service.TestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/tests")
public class TestController {
    @Autowired private TestService testService;
    
    @GetMapping
    public ResponseEntity<List<Test>> getAllTests() {
        return ResponseEntity.ok(testService.getAllTests());
    }
}`,

  'controller/AttemptController.java': `package com.craptitude.controller;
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
}`,

  'controller/DashboardController.java': `package com.craptitude.controller;
import com.craptitude.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    @Autowired private DashboardService dashboardService;
    
    @GetMapping
    public ResponseEntity<Map<String, Object>> getDashboard(Authentication auth) {
        return ResponseEntity.ok(dashboardService.getDashboardStats(auth.getName()));
    }
}`
};

for (const [relPath, content] of Object.entries(files)) {
    const fullPath = path.join(baseDir, relPath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content);
}
console.log('Controllers created successfully!');
