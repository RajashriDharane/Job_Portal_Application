package demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import demo.entity.Job;
import demo.repository.JobRepository;

@Service
public class JobService {

    @Autowired
     JobRepository jresp;

    public String addjob(Job j)
    {
    	jresp.save(j);
    	return "This Job Post Successfully";
    }
    public List<Job>findalljob()
    {
    	return jresp.findAll();
    	
    }
    public Job findbyjobid(int jid)
    {
    	return jresp.findById(jid) .orElse(null);
    }
    public String deletejobbyjid(int jid)
    {
    	Job existingjob=jresp.findById(jid) .orElse(null);
    	if(existingjob==null)
    	{
    		return "No Job Found This id related";
    	}
    	else {
    		jresp.deleteById(jid);
    		return "This job deleted successfully";
    	}
    }
    public String updatejobbyid(int jid,Job newjob)
    {
    	Job existingjob=jresp.findById(jid) .orElse(null);
    	if(existingjob==null)
    	{
    		return "No Job Found for given Jobid";
    	}
    	if(newjob.getTitle()==null && newjob.getSalary()==null && newjob.getLocation()==null && newjob.getExp()==null && newjob.getDescription()==null && newjob.getCompany()==null && newjob.getBond()==null)
    	{
    		return "No new record provided for updation";
    	}
    	if(newjob.getTitle()!=null)
    	{
    		existingjob.setTitle(newjob.getTitle());
    	}
    	if(newjob.getSalary()!=null)
    	{
    		existingjob.setSalary(newjob.getSalary());
    	}
    	if(newjob.getCompany()!=null)
    	{
    		existingjob.setCompany(newjob.getCompany());
    	}
    	if(newjob.getDescription()!=null)
    	{
    		existingjob.setDescription(newjob.getDescription());
    	}
    	if(newjob.getLocation()!=null)
    	{
    		existingjob.setLocation(newjob.getLocation());
    	}
    	if(newjob.getExp()!=null)
    	{
    		existingjob.setExp(newjob.getExp());
    	}
    	if(newjob.getBond()!=null)
    	{
    		existingjob.setBond(newjob.getBond());
    	}
    	jresp.save(existingjob);
    	{
    		return "Job updated successfully";
    	}
    }
    	public List<Job> findByTitle(String title)
    	{
    		return jresp.findByTitle(title);
    	}
    	public List<Job> findByCompany(String company)
    	{
    		return jresp.findByCompany(company);
    	}
    	public List<Job> findByLocation(String location)
    	{
    		return jresp.findByLocation(location);
    	}
    }
