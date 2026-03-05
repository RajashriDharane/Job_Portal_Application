package demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import demo.entity.JobApplication;
import demo.repository.JobApplicationRepository;

@Service
public class JobApplicationService {
	@Autowired
	JobApplicationRepository jaresp;
	public String applyjob(JobApplication j)
	{
		jaresp.save(j);
		return "Apply successfully";
	}
 public List<JobApplication>findallapplication()
 {
	 return jaresp.findAll();
 }
}
