import { useEffect, useState } from "react";
import SimpleSlider from "../../Carousel/SimpleSlider";
import axios from "axios";
import { NavLink } from "react-router-dom";

const Sports = () => {
    const [sports, setSports] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:8080/sports")
            .then((res) => {
                console.log(res.data);
                setSports(res.data);
            });
    }, []);
    return (
        <div>
            <SimpleSlider />
            <div className="movie-grid">
                {sports.map((sport) => (
                    <div className="movielist" key={sport.id}>
                        <img
                            className="movielistimage"
                            src={sport.img}
                            alt=""
                        />
                        <h3 className="movielisttitle">{sport.title}</h3>
                        <p className="movielistgenres">{sport.team}</p>
                        <br />
                        <NavLink to={`/details/sports/${sport.id}`} className="view-details-button ">View Details</NavLink>
                    </div>
                ))}
            </div>
        </div>
    )
}
export default Sports