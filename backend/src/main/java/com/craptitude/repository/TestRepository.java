package com.craptitude.repository;
import com.craptitude.entity.Test;
import com.craptitude.enums.Topic;
import com.craptitude.enums.TestType;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TestRepository extends JpaRepository<Test, Long> {
    List<Test> findByTopic(Topic topic);
    List<Test> findByTestType(TestType testType);
}