package demo.controller;

import java.io.File;
import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;


import demo.entity.JobApplication;
import demo.service.JobApplicationService;

@RestController
@CrossOrigin
public class JobApplicationController {

    // folder in project root

    @Autowired
    JobApplicationService jaservice;

    @PostMapping("/applyjob")
    public String applyjob(@RequestBody JobApplication j)
    {
           
        return jaservice.applyjob(j);
    }

    @GetMapping("/findallapplication")
    public List<JobApplication> findallapplication() {
        return jaservice.findallapplication();
    }
}
