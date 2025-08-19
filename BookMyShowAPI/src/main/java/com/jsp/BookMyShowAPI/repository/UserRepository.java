package com.jsp.BookMyShowAPI.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.jsp.BookMyShowAPI.entity.User;

@Repository
public interface UserRepository extends JpaRepository<User, Integer> {

}
