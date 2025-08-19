package com.jsp.BookMyShowAPI.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.jsp.BookMyShowAPI.entity.Movie;
import com.jsp.BookMyShowAPI.service.MovieService;
import com.jsp.BookMyShowAPI.service.ResponseStructure;

import lombok.AllArgsConstructor;

@RestController
@AllArgsConstructor
public class MovieController {

	private MovieService movieService;

	@PostMapping("movies")
	public ResponseEntity<ResponseStructure<Movie>> saveMovie(@RequestBody Movie movie) {

		return movieService.validateMovie(movie);
	}

	@GetMapping("movies/{id}")
	public ResponseEntity<ResponseStructure<Movie>> findMovieById(@PathVariable int id) {
		return movieService.findMovieById(id);
	}

//	@PatchMapping("movies/{id}")
//	public ResponseEntity<ResponseStructure<Movie>> updateMovieById(@PathVariable int id, @RequestBody Movie movie) {
//		return movieService.updateMovieByid(id, movie);
//	}
	
	@PatchMapping("movies/{id}")
	public void updateMovieById(@PathVariable int id,  @RequestBody Map<String, Integer> body) {
		int seats = body.get("seats");
		movieService.updateMovieById(id, seats);
	}

	@DeleteMapping("movies/{id}")
	public ResponseEntity<ResponseStructure<Movie>> deleteMovieById(@PathVariable int id) {
		return movieService.deleteMovieById(id);
	}

//	@PostMapping("movies/{movieId}/{userId}")
//	public ResponseEntity<ResponseStructure<Movie>> addUserToMovie(@PathVariable int movieId,
//			@PathVariable int userId) {
//		return movieService.addUserToMovie(movieId, userId);
//	}

	@GetMapping("movies/movieName/{movieName}")
	public ResponseEntity<ResponseStructure<Movie>> findMovieByMovieName(@PathVariable String movieName) {
		return movieService.findByMovieName(movieName);
	}
	
	@GetMapping("movies")
	public List<Movie> findAllMovie(){
		return movieService.findAllMovies();
	}

}
