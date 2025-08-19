package com.jsp.BookMyShowAPI.service;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.jsp.BookMyShowAPI.entity.Movie;
import com.jsp.BookMyShowAPI.entity.User;
import com.jsp.BookMyShowAPI.exception.UnableToFindMovieById;
import com.jsp.BookMyShowAPI.exception.UnableToSaveUser;
import com.jsp.BookMyShowAPI.repository.UserRepository;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class UserService {
	
	private UserRepository userRepository;
	
	public ResponseEntity<ResponseStructure<User>> validateUser(User user) {
		if (user.getName().length() < 3  || user.getEmail().length() < 6) {
			throw new UnableToSaveUser("Please check the input parameters");
		}

		User savedUser = userRepository.save(user);

		ResponseStructure<User> responseStructure = new ResponseStructure<User>();
		responseStructure.setStatusCode(HttpStatus.CREATED.value());
		responseStructure.setMessage("User Stored successfully");
		responseStructure.setData(savedUser);
		return new ResponseEntity<ResponseStructure<User>>(responseStructure,HttpStatus.CREATED);
	}
	public ResponseEntity<ResponseStructure<User>> findUserById(int id) {
		Optional<User> user = userRepository.findById(id);

		if (user.isEmpty() || !user.isPresent()) {
			throw new UnableToFindMovieById("Please check your ID");
		}
		ResponseStructure<User> responseStructure = new ResponseStructure<User>();
		responseStructure.setStatusCode(HttpStatus.FOUND.value());
		responseStructure.setMessage("Your User data is found");
		responseStructure.setData(user.get());

		return new ResponseEntity<ResponseStructure<User>>(responseStructure, HttpStatus.CREATED);

	}
	
	public ResponseEntity<ResponseStructure<User>> updateUserByid(int id, User user) {
		Optional<User> Olduser = userRepository.findById(id);

		if (Olduser.isEmpty() || !Olduser.isPresent()) {
			throw new UnableToFindMovieById("Please check your ID");
		}

		userRepository.save(user);
		ResponseStructure<User> responseStructure = new ResponseStructure<User>();
		responseStructure.setStatusCode(HttpStatus.FOUND.value());
		responseStructure.setMessage("Your movie is Updated");
		responseStructure.setData(user);

		return new ResponseEntity<ResponseStructure<User>>(responseStructure, HttpStatus.CREATED);
	}
	
	public ResponseEntity<ResponseStructure<User>> deleteUserById(int id) {
		Optional<User> Olduser = userRepository.findById(id);

		if (Olduser.isEmpty() || !Olduser.isPresent()) {
			throw new UnableToFindMovieById("Please check your ID");
		}
		
		
		userRepository.deleteById(id);
		ResponseStructure<User> responseStructure = new ResponseStructure<User>();
		responseStructure.setStatusCode(HttpStatus.ACCEPTED.value());
		responseStructure.setMessage("Your movie is deleted");

		return new ResponseEntity<ResponseStructure<User>>(responseStructure, HttpStatus.ACCEPTED);
	}
	
	public List<User> fetchAllUsers()
	{
		return userRepository.findAll();
	}

}
