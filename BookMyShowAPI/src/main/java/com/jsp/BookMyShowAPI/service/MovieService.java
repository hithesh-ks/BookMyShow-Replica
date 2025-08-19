package com.jsp.BookMyShowAPI.service;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.jsp.BookMyShowAPI.entity.Movie;
import com.jsp.BookMyShowAPI.entity.User;
import com.jsp.BookMyShowAPI.exception.UnableToFindMovieById;
import com.jsp.BookMyShowAPI.exception.UnableToFindUserById;
import com.jsp.BookMyShowAPI.repository.MovieRepository;
import com.jsp.BookMyShowAPI.repository.UserRepository;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class MovieService {

	private MovieRepository movieRepository;

	private UserRepository userRepository;

	public ResponseEntity<ResponseStructure<Movie>> validateMovie(Movie movie) {
		if (movie.getTitle().length() < 3 || movie.getSeats() <= 10) {
			throw new RuntimeException("Please check the input parameters");
		}

		Movie savedMovie = movieRepository.save(movie);

		ResponseStructure<Movie> responseStructure = new ResponseStructure<Movie>();
		responseStructure.setStatusCode(HttpStatus.CREATED.value());
		responseStructure.setMessage("Movie Stored successfully");
		responseStructure.setData(savedMovie);

		return new ResponseEntity<ResponseStructure<Movie>>(responseStructure, HttpStatus.CREATED);
	}

	public ResponseEntity<ResponseStructure<Movie>> findMovieById(int id) {
		Optional<Movie> movie = movieRepository.findById(id);

		if (movie.isEmpty() || !movie.isPresent()) {
			throw new UnableToFindMovieById("Please check your ID");
		}
		ResponseStructure<Movie> responseStructure = new ResponseStructure<Movie>();
		responseStructure.setStatusCode(HttpStatus.FOUND.value());
		responseStructure.setMessage("Your movie is found");
		responseStructure.setData(movie.get());

		return new ResponseEntity<ResponseStructure<Movie>>(responseStructure, HttpStatus.CREATED);

	}

//	public ResponseEntity<ResponseStructure<Movie>> updateMovieByid(int id, Movie movie) {
//		Optional<Movie> Oldmovie = movieRepository.findById(id);
//
//		if (Oldmovie.isEmpty() || !Oldmovie.isPresent()) {
//			throw new UnableToFindMovieById("Please check your ID");
//		}
//
//		movieRepository.save(movie);
//		ResponseStructure<Movie> responseStructure = new ResponseStructure<Movie>();
//		responseStructure.setStatusCode(HttpStatus.FOUND.value());
//		responseStructure.setMessage("Your movie is Updated");
//		responseStructure.setData(movie);
//
//		return new ResponseEntity<ResponseStructure<Movie>>(responseStructure, HttpStatus.CREATED);
//	}

	public void updateMovieById(int id, int seats) {
		Optional<Movie> movie = movieRepository.findById(id);
		movie.get().setSeats(seats);
		movieRepository.save(movie.get());
	}
	
	
	public ResponseEntity<ResponseStructure<Movie>> deleteMovieById(int id) {
		Optional<Movie> Oldmovie = movieRepository.findById(id);

		if (Oldmovie.isEmpty() || !Oldmovie.isPresent()) {
			throw new UnableToFindMovieById("Please check your ID");
		}

		movieRepository.deleteById(id);
		ResponseStructure<Movie> responseStructure = new ResponseStructure<Movie>();
		responseStructure.setStatusCode(HttpStatus.ACCEPTED.value());
		responseStructure.setMessage("Your movie is deleted");
		responseStructure.setData(Oldmovie.get());

		return new ResponseEntity<ResponseStructure<Movie>>(responseStructure, HttpStatus.ACCEPTED);
	}

//	public ResponseEntity<ResponseStructure<Movie>> addUserToMovie(int movieId, int userId) {
//		Optional<Movie> movie1 = movieRepository.findById(movieId);
//
//		Optional<User> user1 = userRepository.findById(userId);
//
//		Movie movie = movie1.get();
//		User user = user1.get();
//
//		if (movie1.isEmpty() || !movie1.isPresent()) {
//			throw new UnableToFindMovieById("Please check your ID");
//		}
//		if (user1.isEmpty() || !user1.isPresent()) {
//			throw new UnableToFindUserById("Please check your ID");
//		}
//
//		if (movie.getUsers().size() >= movie.getSeats()) {
//			throw new RuntimeException("Movie is full");
//		}
//
//		List<User> list = movie.getUsers();
//		list.add(user);
//		movie.setUsers(list);
//
////		user.setMovie(movie);
//
//		movieRepository.save(movie);
//		userRepository.save(user);
//
//		ResponseStructure<Movie> responseStructure = new ResponseStructure<Movie>();
//		responseStructure.setStatusCode(HttpStatus.CREATED.value());
//		responseStructure.setMessage("Movie Stored successfully");
//		responseStructure.setData(movie);
//
//		return new ResponseEntity<ResponseStructure<Movie>>(responseStructure, HttpStatus.CREATED);
//	}

	public ResponseEntity<ResponseStructure<Movie>> findByMovieName(String name) {
		Optional<Movie> movie = movieRepository.findByTitle(name);

		if (movie.isEmpty() || !movie.isPresent()) {
			throw new UnableToFindMovieById("Please check your ID");
		}
		ResponseStructure<Movie> responseStructure = new ResponseStructure<Movie>();
		responseStructure.setStatusCode(HttpStatus.FOUND.value());
		responseStructure.setMessage("Your movie is found");
		responseStructure.setData(movie.get());

		return new ResponseEntity<ResponseStructure<Movie>>(responseStructure, HttpStatus.FOUND);

	}

	public List<Movie> findAllMovies() {

		return movieRepository.findAll();
	}

}
