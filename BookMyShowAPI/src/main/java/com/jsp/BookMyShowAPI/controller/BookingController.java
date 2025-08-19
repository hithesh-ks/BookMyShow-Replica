package com.jsp.BookMyShowAPI.controller;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.jsp.BookMyShowAPI.entity.Booking;
import com.jsp.BookMyShowAPI.service.BookingService;

import jakarta.persistence.GeneratedValue;
import lombok.AllArgsConstructor;

@RestController
@AllArgsConstructor
public class BookingController {

	private BookingService bookingService;

	@PostMapping("booking")
	public Booking saveBookingUser(@RequestBody Booking booking) {
		return bookingService.saveBookingUser(booking);
	}

	@GetMapping("booking")
	public List<Booking> fetchAllBooking() {

		return bookingService.fetchAllBooking();
	}
	
	@DeleteMapping("booking/{id}")
	public void deletedBookingById(@PathVariable int id) {
		bookingService.deleteBookingById(id);		
	}
}
