import MovieCard1 from "./MovieCard.jsx/MovieCard1";
import MovieCard2 from "./MovieCard.jsx/MovieCard2";
import MovieCard3 from "./MovieCard.jsx/MovieCard3";
import MovieCard4 from "./MovieCard.jsx/MovieCard4";
import MovieCard5 from "./MovieCard.jsx/MovieCard5";
import MovieCard6 from "./MovieCard.jsx/MovieCard6";

const MoviesList = () => {
    return (
        <>

            <h1 id="RecomendedMovies">Recomended Movies</h1>
            <div className="ListofMovies">

                <MovieCard1 />
                <MovieCard2 />
                <MovieCard3 />
                <MovieCard4 />
                <MovieCard5 />
                {/* <MovieCard6 /> */}
            </div>
            <img id="movieimg" src="https://assets-in.bmscdn.com/discovery-catalog/collections/tr:w-1440,h-120/stream-leadin-web-collection-202210241242.png" alt="" />
        </>
    )
}
export default MoviesList;