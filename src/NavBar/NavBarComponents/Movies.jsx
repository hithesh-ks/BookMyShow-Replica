import axios from "axios";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import SimpleSlider from "../../Carousel/SimpleSlider";

const Movies = () => {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:8080/movies")
            .then((res) => {
                console.log(res.data);
                setMovies(res.data);

            });
    }, []);

    return (
        <div>
            <SimpleSlider />
            <div className="movie-grid">
                {movies.map((movie) => (
                    <div className="movielist" key={movie.id}>
                        <img
                            className="movielistimage"
                            src={movie.img}
                            alt=""
                        />
                        <h3 className="movielisttitle">{movie.title}</h3>
                        <p className="movielistgenres">{movie.genre}</p>
                        <br />
                        <NavLink to={`/details/movies/${movie.id}`} className="view-details-button ">View Details</NavLink>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Movies;



// import axios from "axios";
// import { useEffect, useState } from "react";
// import { NavLink } from "react-router-dom";
// import SimpleSlider from "../../Carousel/SimpleSlider";

// const Movies = () => {
//     const [movies, setMovies] = useState([]);

//     useEffect(() => {
//         axios.get("http://localhost:3000/movies")
//             .then((res) => {
//                 console.log(res.data);
//                 setMovies(res.data);
//             });
//     }, []);

//     return (
//         <div>
//             <SimpleSlider />
//             {/* <div className="movie-grid"> */}
//             {
//                 movies.map((movie) => {
//                     return (
//                         <div className="movielist" key={movie.id}>
//                             <img
//                                 className="movielistimage"
//                                 src={movie.img}
//                                 alt=""
//                             />
//                             <h3 className="movielisttitle">{movie.title}</h3>
//                             <p className="movielistgenres">{movie.genre}</p>
//                             <br />
//                             <NavLink to={`/details/movies/${movie.id}`} className="view-details-button ">View Details</NavLink>
//                         </div>
//                     )
//                 })}
//             {/* </div> */}
//         </div>
//     );
// };

// export default Movies;
