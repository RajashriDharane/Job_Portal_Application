package demo.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;

@Entity
public class JobApplication {
	

	    @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;

	    private Long jobId;
	    private String name;
	    private String education;
	    private String email;
	    private String contact;
	    private String skills;

	    @Lob
	    @Column(columnDefinition = "LONGTEXT")
	    private String profileBase64;

	    @Lob
	    @Column(columnDefinition = "LONGTEXT")
	    private String resumeBase64;

		public JobApplication() {
			super();
		}

		public Long getId() {
			return id;
		}

		public void setId(Long id) {
			this.id = id;
		}

		public Long getJobId() {
			return jobId;
		}

		public void setJobId(Long jobId) {
			this.jobId = jobId;
		}

		public String getName() {
			return name;
		}

		public void setName(String name) {
			this.name = name;
		}

		public String getEducation() {
			return education;
		}

		public void setEducation(String education) {
			this.education = education;
		}

		public String getEmail() {
			return email;
		}

		public void setEmail(String email) {
			this.email = email;
		}

		public String getContact() {
			return contact;
		}

		public void setContact(String contact) {
			this.contact = contact;
		}

		public String getSkills() {
			return skills;
		}

		public void setSkills(String skills) {
			this.skills = skills;
		}

		public String getProfileBase64() {
			return profileBase64;
		}

		public void setProfileBase64(String profileBase64) {
			this.profileBase64 = profileBase64;
		}

		public String getResumeBase64() {
			return resumeBase64;
		}

		public void setResumeBase64(String resumeBase64) {
			this.resumeBase64 = resumeBase64;
		}
	    
	}
