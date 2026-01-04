package com.login.exception;

import org.springframework.http.HttpStatus;

import lombok.AllArgsConstructor;
import lombok.Data;


//@Data
//@AllArgsConstructor
public class ErrorResponse {
	private final HttpStatus status;
	private final String message;
	public HttpStatus getStatus() {
		return status;
	}
	public String getMessage() {
		return message;
	}
	public ErrorResponse(HttpStatus status, String message) {
		super();
		this.status = status;
		this.message = message;
	}
	
	
}
