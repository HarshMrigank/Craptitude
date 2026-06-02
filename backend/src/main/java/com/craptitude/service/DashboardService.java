package com.craptitude.service;
import com.craptitude.entity.Result;
import com.craptitude.entity.User;
import com.craptitude.repository.ResultRepository;
import com.craptitude.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class DashboardService {
    @Autowired private ResultRepository resultRepository;
    @Autowired private UserRepository userRepository;
    
    public Map<String, Object> getDashboardStats(String username) {
        User user = userRepository.findByUsername(username).orElseThrow();
        List<Result> results = resultRepository.findByUserId(user.getId());
        
        int testsTaken = results.size();
        int totalScore = results.stream().mapToInt(Result::getScore).sum();
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("testsTaken", testsTaken);
        stats.put("totalScore", totalScore);
        stats.put("recentResults", results.stream().limit(5).toList());
        
        return stats;
    }
}