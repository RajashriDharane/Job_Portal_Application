package demo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;


@Entity
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer jid;

     String title;
     String description;
     String location;
     String company;
     Double salary;
     Double bond;
     String exp;
	 public Job() {
		super();
		
	 }
	 public Integer getJid() {
		 return jid;
	 }
	 public void setJid(Integer jid) {
		 this.jid = jid;
	 }
	 public String getTitle() {
		 return title;
	 }
	 public void setTitle(String title) {
		 this.title = title;
	 }
	 public String getDescription() {
		 return description;
	 }
	 public void setDescription(String description) {
		 this.description = description;
	 }
	 public String getLocation() {
		 return location;
	 }
	 public void setLocation(String location) {
		 this.location = location;
	 }
	 public String getCompany() {
		 return company;
	 }
	 public void setCompany(String company) {
		 this.company = company;
	 }
	 public Double getSalary() {
		 return salary;
	 }
	 public void setSalary(Double salary) {
		 this.salary = salary;
	 }
	 public Double getBond() {
		 return bond;
	 }
	 public void setBond(Double bond) {
		 this.bond = bond;
	 }
	 public String getExp() {
		 return exp;
	 }
	 public void setExp(String exp) {
		 this.exp = exp;
	 }
}
	