package com.login.dto;

import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

//@Data
//@AllArgsConstructor
//@NoArgsConstructor
public class AuthDto {
//	@NotEmpty(message = "Please provide username or email...")
	private String email;
//	@NotEmpty(message = "Please give a password...")
	private String password;
	private String role;
	private String name;




	public String getRole() {
		return role;
	}

	public void setRole(String role) {
		this.role = role;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
	}
	public AuthDto(String email, String password,String role,String name) {
		super();
		this.email = email;
		this.password = password;
		this.role = role;
		this.name = name;

	}
	public AuthDto() {
		super();
		// TODO Auto-generated constructor stub
	}

	
}
