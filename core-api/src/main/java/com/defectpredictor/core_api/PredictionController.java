package com.defectpredictor.core_api;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/api/java")
@CrossOrigin(origins = "*") // This is crucial: it allows our future React frontend to talk to this server securely
public class PredictionController {

    @PostMapping("/analyze")
    public ResponseEntity<String> analyzeCode(@RequestBody Object requestData) {

        // 1. This is the address of your Python Machine Learning server
        String pythonApiUrl = "http://127.0.0.1:8000/api/predict";

        // 2. RestTemplate is Java's tool for making web requests (acting like a browser)
        RestTemplate restTemplate = new RestTemplate();

        // 3. Forward the data to Python, ask for the prediction, and send it back to the user
        try {
            ResponseEntity<String> response = restTemplate.postForEntity(pythonApiUrl, requestData, String.class);
            return response;
        } catch (Exception e) {
            return ResponseEntity.status(500).body("{\"error\": \"Could not connect to Python ML Engine. Is it running?\"}");
        }
    }
}