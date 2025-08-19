package com.jsp.BookMyShowAPI.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.jsp.BookMyShowAPI.entity.Booking;
import com.jsp.BookMyShowAPI.repository.BookingRepository;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class BookingService {
	
	private BookingRepository bookingRepository;

	
	public Booking saveBookingUser(Booking booking) {
		
		Booking savedBookedUser = bookingRepository.save(booking);
		return savedBookedUser;
	}
	
	public List<Booking> fetchAllBooking(){
		return bookingRepository.findAll();
	}
	
	public void deleteBookingById(int id) {
		 bookingRepository.deleteById(id);
	
	}
}
