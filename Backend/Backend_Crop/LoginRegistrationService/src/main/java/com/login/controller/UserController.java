package com.login.controller;

import java.util.HashMap;
import java.util.Map;

import com.login.exception.UserNotFoundException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.login.dto.AuthDto;
import com.login.dto.UserDto;
import com.login.exception.InvalidCredentialException;
import com.login.exception.UserAlreadyPresentException;
import com.login.model.User;
import com.login.security.Jwtutil;
import com.login.service.UserServiceImpl;

import jakarta.validation.Valid;

@RestController
@Validated
@RequestMapping("/api/user")
@CrossOrigin()
public class UserController {
	Logger logger = LoggerFactory.getLogger(UserController.class);

	@Autowired
	private UserServiceImpl userService;

	@Autowired
	private Jwtutil jwtutil;

	@PostMapping("/register")
	public ResponseEntity<String> registerUser(@RequestBody @Valid User user) throws UserAlreadyPresentException {
		// user.setId(userService.genrateUniqueRandomId());
		if (userService.registerUser(user)) {

			if (user.getRole().equalsIgnoreCase("Dealer")) {
				return new ResponseEntity<String>("Dealer added successfully!!!", HttpStatus.OK);
			}
			if (user.getRole().equalsIgnoreCase("Farmer")) {
				return new ResponseEntity<String>("Farmer added successfully!!!", HttpStatus.OK);
			}
			return new ResponseEntity<String>("Admin added successfully!!!", HttpStatus.OK);

		} else {
			return new ResponseEntity<String>("Something went worng!!!", HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@PostMapping("/login")
	public ResponseEntity<Object> loginUser(@RequestBody @Valid AuthDto loginUser) throws InvalidCredentialException {
		System.err.println(loginUser);
//		Map<String,Object> responseMap = new HashMap<>();
		String s=userService.login(loginUser);

		return generateResponse("Logged in bro",HttpStatus.OK, loginUser, s);
	}

	@GetMapping("/validate")
	public ResponseEntity<String> validate(@RequestParam("token") String token) {
		jwtutil.validateToken(token);
		return ResponseEntity.ok("Token is valid");

	}

	@GetMapping("/getUser/{userEmailId}")
    public ResponseEntity<UserDto> getUserEmailId(@PathVariable String userEmailId){
    	
    	System.out.println("hello world");
    	
        //return new ResponseEntity<>(userService.getUser(userName),HttpStatus.OK);
    	return ResponseEntity.ok(userService.getUser(userEmailId));
    }
	@PutMapping("/updateUser/{id}")
	public ResponseEntity<UserDto> updateUser (@RequestBody User user,@PathVariable int id)  {

		return  ResponseEntity.ok((UserDto) userService.updateUser(user,id));
	}

	@DeleteMapping("/deleteUser/{id}")
	public ResponseEntity<String> deleteUser(@PathVariable int id) {
		return ResponseEntity.ok(userService.deleteUser(id));
	}
	

	private ResponseEntity<Object> generateResponse(String message, HttpStatus httpStatus, Object responseObj,
			String token) {
		Map<String, Object> map = new HashMap<>();
		map.put("Message", message);
		map.put("Status", httpStatus.value());
		map.put("Data", responseObj);

		map.put("Token", token);

		return new ResponseEntity<>(map, httpStatus);
	}


}

// eyJhbGciOiJIUzUxMiJ9.eyJyb2xlIjoiVXNlciIsImlkIjoxLCJlbWFpbCI6InN1bW1lckBnbWFpbC5jb20iLCJzdWIiOiJBYmhpc2hlayIsImlhdCI6MTcyOTc1NjAzNSwiZXhwIjoxNzI5Nzc0MDM1fQ.t-Npz2U597bgwtRUdby628F0EBN7Npg1g6Ws7nkCSgBDVQcK3P8ikZv4PpW_i0dmEh3IgHdLdAfnc3_XajcZ7Q
