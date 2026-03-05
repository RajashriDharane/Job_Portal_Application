package demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import demo.dto.UserDTO;

import demo.entity.User;
import demo.service.UserService;

@RestController
@CrossOrigin
public class UserController {
	@Autowired
	UserService uservice;
	@PostMapping("/register")
	public String registeruser(@RequestBody User u)
	{
		return uservice.registration(u);
	}
	@PostMapping("/login")
	public ResponseEntity<?> login(@RequestBody UserDTO dto)
	{
		//valid login-->return user object status ok
		//login fail unAuthorized "Invalid username or password"
		User existinguser=uservice.login(dto);
		if(existinguser!=null)
		{
			return ResponseEntity.ok(existinguser);//ResponseEntity is used to set the body and status
		}
		else {
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
					.body("Invalid username or password");
		}
	}

}
