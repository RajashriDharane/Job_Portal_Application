package demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import demo.entity.Job;

public interface JobRepository extends JpaRepository<Job, Integer> {
   public List<Job>findByTitle(String title);
   public List<Job>findByLocation(String location);
   public List<Job>findByCompany(String company);
}


