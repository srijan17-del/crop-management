package com.login.configuration;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

import com.login.service.CustomUserDetailsService;

//enables spring security features
@EnableWebSecurity
@Configuration
public class SecurityConfig {
	
	@Autowired
	CustomUserDetailsService customUserDetailsService;


	// crateing a obj of bcrytpasswordEncoder it will encode all passwords 
    @Bean
    static PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder();
	}

    // csrf cross site request forgery  we need to disable that csrf 
    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception{
		 
		 http.csrf(c -> c.disable())
		.authorizeHttpRequests( 
				// configures request should be authorized 
				//request  matcher the url present in side this method is accessiable without authentication
				request -> request.requestMatchers("/api/user/getUser/**").permitAll()
				.requestMatchers("/api/user/validate").permitAll()
				.requestMatchers("/api/user/register").permitAll()
						.requestMatchers("/api/user/updateUser/**").permitAll()
						.requestMatchers("/api/user/deleteUser/**").permitAll()
				//anyrequest() and authenticated() this request reqires authentication
				.requestMatchers("/api/user/login").permitAll().anyRequest().authenticated());
		
		 
		return http.build();
				
		
	}

    //Dao auth  it retrives user details from CustomerUserDetailsService
    //r performing the actual authentication logic. It contains the logic to verify the credentials of a specific type of authentication request.
    @Bean
    AuthenticationProvider authenticationProvider() {
		DaoAuthenticationProvider authenticationProvider =new DaoAuthenticationProvider();
		
		authenticationProvider.setUserDetailsService(customUserDetailsService);
		authenticationProvider.setPasswordEncoder(passwordEncoder());
		
		return authenticationProvider;
	}

    // method for authenticating an Authentication object.
    //process of authenticating a user by delegating to one or more AuthenticationProvider instances.
    @Bean
    AuthenticationManager authenticationManager() {
    	
		return new ProviderManager(authenticationProvider());
	}
}
