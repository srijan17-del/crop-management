package com.api.filter;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Component;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import com.api.util.Jwtutil;

import org.springframework.http.HttpMethod;
import org.springframework.http.server.reactive.ServerHttpRequest;

@Component
public class JwtAuthenticationFilter extends AbstractGatewayFilterFactory<JwtAuthenticationFilter.Config> {

    private Logger logger = LoggerFactory.getLogger(JwtAuthenticationFilter.class);

    @Autowired
    private Jwtutil jwtUtil;

    @Autowired
    private RouteValidator validator;

    public JwtAuthenticationFilter() {
        super(Config.class);
    }

    @Override
    public GatewayFilter apply(Config config) {
        return ((exchange, chain) -> {
            ServerHttpRequest request = exchange.getRequest();
            if (validator.isSecured.test(request)) {
                if (!request.getHeaders().containsKey(HttpHeaders.AUTHORIZATION)) {
                    logger.error("Missing Authorization header");
                    throw new RuntimeException("Missing Authorization header");
                }

                String authHeader = request.getHeaders().get(HttpHeaders.AUTHORIZATION).get(0);
                HttpMethod method = request.getMethod();
                
                if (authHeader != null && authHeader.startsWith("Bearer ")) {
                    authHeader = authHeader.substring(7);
                }

                try {
                    jwtUtil.validateToken(authHeader);
                    String role = jwtUtil.extractRole(authHeader);
                    String path = request.getURI().getPath();

                    logger.info("Checking access for role: '{}', path: '{}'", role, path);

                    if (!checkRoleAccess(role, path, method)) {
                        logger.error("Unauthorized access: Role '{}' does not have access to path '{}'", role, path);
                        throw new RuntimeException("Unauthorized access");
                    }
                } catch (Exception e) {
                    logger.error("Invalid access: {}", e.getMessage());
                    throw new RuntimeException("Unauthorized access to the application");
                }
            }
            return chain.filter(exchange);
        });
    }

    private boolean checkRoleAccess(String role, String path, HttpMethod method) {
        if (role.equalsIgnoreCase("ADMIN")) {
            return true; // Admin can access everything
        } else if (role.equalsIgnoreCase("FARMER")) {
            return path.startsWith("/farmer") || path.startsWith("/api/user") ;
//                    || path.startsWith("/crop") ;
            
        } else if (role.equalsIgnoreCase("DEALER")) {
            return path.startsWith("/dealer") || path.startsWith("/api/user") 
                    || (path.startsWith("/crop") && method.equals(HttpMethod.GET)) || path.startsWith("/orders");
        }
        return false; // Default: deny access
    }

    public static class Config {
        // Configuration properties can be added here if needed in the future
    }
}