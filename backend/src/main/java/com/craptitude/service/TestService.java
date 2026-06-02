package com.craptitude.service;
import com.craptitude.entity.Test;
import com.craptitude.repository.TestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TestService {
    @Autowired private TestRepository testRepository;
    public List<Test> getAllTests() {
        return testRepository.findAll();
    }
}