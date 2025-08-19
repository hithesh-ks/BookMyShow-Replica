package com.jsp.BookMyShowAPI.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.jsp.BookMyShowAPI.entity.Booking;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Integer> {

}
