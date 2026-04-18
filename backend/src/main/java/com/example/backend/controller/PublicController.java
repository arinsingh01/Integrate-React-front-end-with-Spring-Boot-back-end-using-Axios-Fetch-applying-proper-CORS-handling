package com.example.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Arrays;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/public")
public class PublicController {

    @GetMapping("/data")
    public List<Map<String, String>> getPublicData() {
        return Arrays.asList(
            Map.of("id", "1", "name", "Alpha Project", "status", "Active"),
            Map.of("id", "2", "name", "Beta Release", "status", "Pending"),
            Map.of("id", "3", "name", "Gamma Setup", "status", "Completed")
        );
    }
}
