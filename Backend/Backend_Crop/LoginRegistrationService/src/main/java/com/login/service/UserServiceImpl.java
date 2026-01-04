package com.login.service;

import java.util.List;
import java.util.Optional;
import java.util.Random;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.login.dto.AuthDto;
import com.login.dto.EntityToDto;
import com.login.dto.UserDto;
import com.login.exception.InvalidCredentialException;
import com.login.exception.UserAlreadyPresentException;
import com.login.exception.UserNotFoundException;
import com.login.model.User;
import com.login.repository.UserRepository;
import com.login.security.Jwtutil;

@Service
public class UserServiceImpl implements UserService{

	private Logger logger = LoggerFactory.getLogger(UserServiceImpl.class);
	
	@Autowired
	private PasswordEncoder passwordEncoder;
	
	@Autowired
	private AuthenticationManager authenticationManager;
	
	@Autowired
	CustomUserDetailsService customUserDetailsService;

	@Autowired
	Jwtutil jwtutil;
	
	@Autowired
	private UserRepository userRepository;
	
	@Override
	public Boolean  registerUser(User user) throws UserAlreadyPresentException {
		List<User> userList = userRepository.findAll();
		if(userList.isEmpty()) {
			  	logger.info("Registering new user: {}", user.getEmail());
				user.setPassword(passwordEncoder.encode(user.getPassword()));
				User u = userRepository.save(user);
				logger.info("User registered successfully: {}", user.getEmail());
				return true;
		}
		else {
			String email = user.getEmail();
			boolean flag = false;
			for(User u: userList) {
				if(u.getEmail().equalsIgnoreCase(email)) {
					flag = true;
				}
			}
			if(flag) {
				logger.info("User already exists...");
				throw new UserAlreadyPresentException("Can't add user. Already exits.");
			}
			else {
				logger.info("Registering new user: {}", user.getEmail());
				user.setPassword(passwordEncoder.encode(user.getPassword()));
				User u =userRepository.save(user);
				logger.info("User registered successfully: {}", user.getEmail());
				return true;
			}
		}
	}

	@Override
	public int genrateUniqueRandomId() {
		Random random = new Random();
		int id = random.nextInt(999999)+1;
		
		Optional<User> user = userRepository.findById(id);
		if(user.isPresent()) {
			logger.debug("Generated ID already exists: {}. Generating a new ID.", id);
			id = genrateUniqueRandomId();
		}
		logger.debug("Generated unique ID: {}", id);
		return id;
	}

	@Override
	public String login(AuthDto loginUser) throws InvalidCredentialException {
		//need to apply jwt
 	   String str = null;
 	   try {
	 	   Authentication authentication =  authenticationManager.authenticate(
	 			   new UsernamePasswordAuthenticationToken(
	                        loginUser.getEmail(),
	                        loginUser.getPassword()

	                ));
	 	   if(authentication.isAuthenticated()) {
	 		   User u = userRepository.findByEmail(loginUser.getEmail());
				int id = u.getId();
	 		  logger.info("User authenticated successfully: {}", u.getEmail());
	 		   str = jwtutil.generateToken(u.getName(),u.getRole(),u.getId(),u.getEmail());
	 	   	   return str;
	 	   }else {
	 		  logger.warn("Invalid credentials for user: {}", loginUser.getEmail());
	 		  throw new InvalidCredentialException("Invalid user name or password(UserService)");
	 	   }
 	   }
 	   catch(BadCredentialsException e) {
 		  logger.error("Invalid credentials: {}", loginUser.getEmail(), e);
 		   throw new InvalidCredentialException("Invalid user name or password");
 	   }
	}
	
	@Override
    public UserDto getUser(String email) {

        User u =  userRepository.findByEmail(email);
        logger.debug("Fetched user details for: {}", email);
        System.out.println(u);

        if(u!=null){

        	logger.info("User found: {}", email);
            return EntityToDto.convertToDto(u);
        }
        logger.warn("User not found: {}", email);
        throw new UsernameNotFoundException("User with username not found");
    }

	@Override
	public Object updateUser(User user,int id) {

		User u = userRepository.findById(id).get();

		if(u!=null) {
			u.setName(user.getName());
			u.setEmail(user.getEmail());
			userRepository.save(u);
			logger.info("User updated");
			return EntityToDto.convertToDto(u);

		}
		logger.warn("User not found: {}", id);
		throw new UsernameNotFoundException("User with username not found");
	}

	@Override
	public String deleteUser(int id) {
		 userRepository.deleteById(id);	;

		return "User deleted successfully";
	}
}
