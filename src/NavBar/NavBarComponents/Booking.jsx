import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const Booking = () => {
    let [booking, setBooking] = useState();
    let navigate = useNavigate();
    let [formData, SetFormData] = useState({
        name: "",
        email: "",
        phone: "",
        seats: 1
    })

    let { name, email, phone, seats } = formData;
    let { id, type } = useParams();
    useEffect(() => {
        axios.get(`http://localhost:8080/${type}/${id}`)
            .then((res) => {
                console.log(res.data.data)
                setBooking(res.data.data)
            })
    }, [])

    let handleChange = (e) => {
        SetFormData({ ...formData, [e.target.name]: e.target.value })
    }

    // let handleSubmit = (e) => {
    //     e.preventDefault();
    //     axios.post(`http://localhost:3000/booking`, formData)
    //         .then((res) => {
    //             console.log(res);
    //             toast.success("Tickets booked successsfully")

    //             setTimeout(() => {
    //                 navigate('/')
    //             }, 5000)
    //         }).catch((err) => {
    //             console.log(err);

    //         })
    // }

    let handleSubmit = (e) => {
        e.preventDefault();
        if (booking && seats <= booking.seats) {
            axios.post("http://localhost:8080/booking", { name, email, phone, seats: Number(seats), type, refId: booking.id, title: booking.title })
                .then((res) => {
                    axios.patch(`http://localhost:8080/${type}/${id}`, { seats: booking.seats - seats })
                })
                .then((res) => {
                    toast.success("Ticket Booked successfully")
                    setTimeout(() => {
                        navigate('/bookinglist')
                    }, 5000)
                })
        }
        else {
            toast.error("Not enough seats available")
        }
    }
    if (!booking) return <h1>Loading....</h1>
    return (
        <div className="booking-container">
            <ToastContainer />
            <h1>Booking Tickets for: {booking.title}</h1>
            <h4>Available Seats: {booking.seats}</h4>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Enter Your Name:</label>
                <input type="text" id="name" name="name" value={name} onChange={handleChange} placeholder="Enter your Name" />

                <label htmlFor="email">Enter Your Email:</label>
                <input type="email" id="email" name="email" value={email} onChange={handleChange} placeholder="Enter your Email" />

                <label htmlFor="phone">Enter Your Phone Number:</label>
                <input type="tel" id="phone" name="phone" value={phone} onChange={handleChange} placeholder="Enter your Phone Number" />

                <label htmlFor="seats">Enter Number of Seats:</label>
                <input type="number" id="seats" name="seats" value={seats} onChange={handleChange} placeholder="Number of Seats" />

                <button>Confirm Tickets</button>
            </form>
        </div>
    );

}

export default Booking;