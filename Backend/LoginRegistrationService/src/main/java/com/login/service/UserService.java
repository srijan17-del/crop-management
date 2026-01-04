package com.login.service;

import com.login.dto.AuthDto;
import com.login.dto.UserDto;
import com.login.exception.InvalidCredentialException;
import com.login.exception.UserAlreadyPresentException;
import com.login.model.User;

public interface UserService {

	public Boolean registerUser(User user) throws UserAlreadyPresentException;

	public int genrateUniqueRandomId();
	
	public String login(AuthDto loginUser) throws InvalidCredentialException;

	public UserDto getUser(String userName);
	public Object updateUser(User user, int id) ;

	 public String deleteUser(int id);
}
