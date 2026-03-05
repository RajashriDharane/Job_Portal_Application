package demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import demo.entity.Job;
import demo.service.JobService;

@RestController
@CrossOrigin

public class JobController {

    @Autowired
   JobService jservice;
    @PostMapping("/addjob")
    public String addjob(@RequestBody Job j)
    {
    	return jservice.addjob(j);
    }
    @GetMapping("/findalljob")
    public List<Job> findalljob()
    {
    	return jservice.findalljob();
    }
    @GetMapping("/findbyjid")
    public Job findbyjid(@RequestParam int jid)
    {
    	 return jservice.findbyjobid(jid);
    }
    @PutMapping("/updatebyjid")
    public String updatejob(@RequestParam int jid,@RequestBody Job newjob)
    {
    	return jservice.updatejobbyid(jid, newjob);
    }
    @DeleteMapping("/deletejobbyjid")
    public String deletejobbyid(@RequestParam int jid)
    {
    	return jservice.deletejobbyjid(jid);
    }
    @GetMapping("/findbytitle")
    public List<Job>findbytitle(@RequestParam String title)
    {
    	return jservice.findByTitle(title);
    }
    @GetMapping("/findbylocation")
    public List<Job>findbylocation(@RequestParam String location)
    {
    	return jservice.findByLocation(location);
    }
    @GetMapping("/findbycompany")
    public List<Job>findbycompany(@RequestParam String company)
    {
    	return jservice.findByCompany(company);
    }
    
}

   



