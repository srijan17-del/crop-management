package com.agriculture.dealerms.model;

import javax.persistence.*;
import javax.validation.constraints.Pattern;

@Entity
@Table(name = "dealer") // Specify the table name in MySQL
public class Dealer {

    public static final String SEQUENCE_NAME = "dealer_sequence"; // Sequence name for reference

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto-increment strategy
    private Integer id; // Change to Integer for auto-increment

    @Pattern(regexp = "^[A-Za-z -]+$", message = "Dealer name required. Only alphabets and - allowed")
    private String name;

    private String email;
    private String password;

    public Dealer() {
        super();
    }

    public Dealer(Integer id, String name, String email, String password) {
        super();
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
    }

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

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public static String getSequenceName() {
        return SEQUENCE_NAME;
    }

    @Override
    public String toString() {
        return "Dealer [id=" + id + ", name=" + name + ", password=" + password + ", email=" + email + "]";
    }
}
