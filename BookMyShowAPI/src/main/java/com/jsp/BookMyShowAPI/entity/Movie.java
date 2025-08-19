package com.jsp.BookMyShowAPI.entity;

import java.util.List;

import org.springframework.stereotype.Component;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.OneToMany;
import jakarta.persistence.SequenceGenerator;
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
public class Movie {

	@Id
//	@GeneratedValue(strategy = GenerationType.IDENTITY, generator = "movieId")
//	@SequenceGenerator(name = "movieId", initialValue = 1, allocationSize = 1, sequenceName = "movieSeqId")
	private int id;
	private String title;
	private String genre;
	private int seats;
	@Lob
	@Column(name = "img", columnDefinition = "TEXT")
	private String img;

	private double ticketPrice;
	
//	@OneToMany(mappedBy = "movie", fetch = FetchType.LAZY)
//	@JsonIgnore
//	private  List<User> users ;

	public Movie(String title, String genre, int seats, String img, double ticketPrice) {
		super();
		this.title = title;
		this.genre = genre;
		this.seats = seats;
		this.img = img;
		this.ticketPrice = ticketPrice;
	}
	
	
	
}
