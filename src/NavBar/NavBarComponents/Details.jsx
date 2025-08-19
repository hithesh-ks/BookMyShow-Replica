import axios from "axios";
import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";

const Details = () => {
    let [details, setDetails] = useState();
    let { type, id } = useParams();
    useEffect(() => {
        axios.get(`http://localhost:8080/${type}/${id}`)
            .then((res) => {
                console.log(res.data);
                setDetails(res.data.data);

            })
    }, [])
    if (!details) {
        return (
            <h1>Loading.....</h1>
        )
    }
    return (
        <div className="details-container">
            {/* <h1>Details</h1> */}
            <h1>{details.title}</h1>

            <div className="details-content">
                <img src={details.img} alt={details.title} />

                <div className="details-info">
                    <h4>{details.genre}</h4>
                    <p>Available Seats: {details.seats}</p>
                    <p>Price : ₹{details.ticketPrice}/-</p>
                    <NavLink to={`/booking/${type}/${id}`}>Book Tickets</NavLink>
                </div>
            </div>
        </div>

    )
}

export default Details;