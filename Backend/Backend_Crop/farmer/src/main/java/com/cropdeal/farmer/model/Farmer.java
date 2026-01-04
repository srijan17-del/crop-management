package com.cropdeal.farmer.model;

import javax.persistence.*;
import javax.validation.constraints.NotEmpty;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Pattern;

@Entity // Marks this class as a JPA entity
@Table(name = "farmer") // Specifies the table name in the database
public class Farmer {

    public static final String SEQUENCE_NAME = "farmer_sequence";

    @Id // Marks this field as the primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto-generate the ID
    private Integer id; // Changed to Integer for auto-generated IDs

    @NotEmpty
    @Pattern(regexp = "^[A-Za-z -]+$", message = "Farmer name required. Only alphabets and - allowed")
    private String name;

    @NotNull
    private String email;

    @NotNull
    private String password;

    // Default constructor
    public Farmer() {
        super();
    }

    // Parameterized constructor
    public Farmer(Integer id, @NotEmpty @Pattern(regexp = "^[A-Za-z -]+$", message = "Farmer name required. Only alphabets and - allowed") String name,
                  @NotNull String email, @NotNull String password) {
        super();
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
    }

    // Getters and Setters
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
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

    public static String getSequenceName() {
        return SEQUENCE_NAME;
    }

    @Override
    public String toString() {
        return "Farmer [id=" + id + ", name=" + name + ", email=" + email + ", password=" + password + "]";
    }
}
