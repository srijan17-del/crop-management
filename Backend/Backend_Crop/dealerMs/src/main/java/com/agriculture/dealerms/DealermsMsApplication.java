package com.agriculture.dealerms;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.EnableEurekaClient;
import org.springframework.cloud.openfeign.EnableFeignClients;

@EnableEurekaClient
@EnableFeignClients(basePackages = "com.agriculture.dealerms.feign")  // Ensure correct package is scanned
@SpringBootApplication
public class DealermsMsApplication {

	public static void main(String[] args) throws Exception {
		SpringApplication.run(DealermsMsApplication.class, args);
	}

}
