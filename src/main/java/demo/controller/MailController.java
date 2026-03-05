package demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import demo.dto.MailRequest;
import demo.service.MailService;

@RestController
	@CrossOrigin
	public class MailController {

	    @Autowired
	    private MailService mailService;

	    @PostMapping("/send-mail")
	    public String sendMail(@RequestBody MailRequest request) {
	        mailService.sendMail(
	            request.getTo(),
	            request.getSubject(),
	            request.getBody()
	        );
	        return "Mail Sent Successfully";
	    }
	}


