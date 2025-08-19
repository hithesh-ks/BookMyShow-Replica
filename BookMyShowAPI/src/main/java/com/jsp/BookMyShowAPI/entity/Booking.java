package com.jsp.BookMyShowAPI.entity;

import org.springframework.stereotype.Component;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Component
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Booking {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	
	private String name;
	private String email;
	private long phone;
	private int seats;
	private String type;
	private int refId;
	private String title;
	
	public Booking(String name, String email, long phone, int seats, String type, int refId, String title) {
		super();
		this.name = name;
		this.email = email;
		this.phone = phone;
		this.seats = seats;
		this.type = type;
		this.refId = refId;
		this.title = title;
	}
	
	
	

}
