package com.agriculture.crop.model;

import javax.persistence.*;
import javax.validation.constraints.*;
import io.swagger.annotations.ApiModelProperty;

@Entity
@Table(name = "Crop")  // Specifies the table name in the database
public class Crop {
    
    public static final String SEQUENCE_NAME = "crop_sequence";

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto-incremented primary key
    private int id;

    @NotEmpty
    @Pattern(regexp = "^[A-Za-z -]+$", message = "Crop type required! Only alphabets and - allowed")
    @ApiModelProperty(notes = "Type of crop", name = "type", required = true, value = "vegetable")
    private String type;

    @NotEmpty
    @Pattern(regexp = "^[A-Za-z -]+$", message = "Crop name required! Only alphabets and - allowed")
    @ApiModelProperty(notes = "Name of crop", name = "name", required = true, value = "tomato")
    private String name;

    @NotNull
    @Digits(fraction = 0, integer = 5)
    @ApiModelProperty(notes = "Price of crop per kg", name = "price", required = true, value = "700")
    private int price;
    @NotNull
    private int farmerId;

    private int quantity;

    private String unit;


    // Default constructor
    public Crop() {
        super();
    }

    // Parameterized constructor
    public Crop(int id, String type, String name, int price,int farmerId , int quantity, String unit) {
        super();
        this.id = id;
        this.type = type;
        this.name = name;
        this.price = price;
        this.farmerId = farmerId;
        this.quantity = quantity;
        this.unit = unit;
    }

    @Override
    public String toString() {
        return "Crop [id=" + id + ", type=" + type + ", name=" + name + ", price=" + price + ", farmerId=" + farmerId + " quantity=" + quantity +" unit=" + unit +"]";
    }

    public String getUnit() {
        return unit;
    }

    public void setUnit(String unit) {
        this.unit = unit;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getPrice() {
        return price;
    }

    public void setPrice(int price) {
        this.price = price;
    }


    public int getFarmerId() {
        return farmerId;
    }

    public void setFarmerId( int farmerId) {
        this.farmerId = farmerId;
    }
}
