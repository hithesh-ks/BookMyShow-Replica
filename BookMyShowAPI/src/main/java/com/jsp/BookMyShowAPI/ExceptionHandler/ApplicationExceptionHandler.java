package com.jsp.BookMyShowAPI.ExceptionHandler;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.jsp.BookMyShowAPI.entity.Movie;
import com.jsp.BookMyShowAPI.exception.UnableToFindMovieById;
import com.jsp.BookMyShowAPI.exception.UnableToSaveMovie;
import com.jsp.BookMyShowAPI.service.ResponseStructure;

@RestControllerAdvice
public class ApplicationExceptionHandler {

	@ExceptionHandler(UnableToFindMovieById.class)
	public ResponseEntity<ResponseStructure<Movie>> handleUnableToFindMovieById(UnableToFindMovieById exception) {

		ResponseStructure<Movie> responseStructure = new ResponseStructure<Movie>();
		responseStructure.setStatusCode(HttpStatus.NOT_FOUND.value());
		responseStructure.setMessage(exception.getMessage());
//		responseStructure.setData("Unable to Find the movie ");

		return new ResponseEntity<ResponseStructure<Movie>>(responseStructure, HttpStatus.NOT_FOUND);
	}
	@ExceptionHandler(UnableToSaveMovie.class)
	public ResponseEntity<ResponseStructure<Movie>> handleUnableToFindMovieById(UnableToSaveMovie exception) {

		ResponseStructure<Movie> responseStructure = new ResponseStructure<Movie>();
		responseStructure.setStatusCode(HttpStatus.BAD_REQUEST.value());
		responseStructure.setMessage(exception.getMessage());
//		responseStructure.setData("Unable to Find the movie ");

		return new ResponseEntity<ResponseStructure<Movie>>(responseStructure, HttpStatus.BAD_REQUEST);
	}
}
