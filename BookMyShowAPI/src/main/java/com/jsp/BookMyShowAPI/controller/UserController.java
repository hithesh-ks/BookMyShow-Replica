package com.jsp.BookMyShowAPI.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.jsp.BookMyShowAPI.entity.User;
import com.jsp.BookMyShowAPI.service.ResponseStructure;
import com.jsp.BookMyShowAPI.service.UserService;

import lombok.AllArgsConstructor;

@RestController 
@AllArgsConstructor
public class UserController {
	
	private UserService userService;
	
	@PostMapping("users")
	public ResponseEntity<ResponseStructure<User>> saveMovie(@RequestBody User user) {
		
		return userService.validateUser(user);
	}
	
	@GetMapping("users/{id}")
	public ResponseEntity<ResponseStructure<User>> findMovieById(@PathVariable int id) {
		return userService.findUserById(id);
	}
	
	@PutMapping("users/{id}")
	public ResponseEntity<ResponseStructure<User>> updateMovieById(@PathVariable int id , @RequestBody  User user) {
		return userService.updateUserByid(id, user);
	}
	
	@DeleteMapping("users/{id}")
	public ResponseEntity<ResponseStructure<User>> deleteMovieById(@PathVariable int id) {
		return userService.deleteUserById(id);
	}
	
	@GetMapping("users")
	public List<User> fetchAllUsers(){
		return userService.fetchAllUsers();
	}
}
