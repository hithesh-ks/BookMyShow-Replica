import axios from "axios"
import { useEffect, useState } from "react"
import { toast, ToastContainer } from "react-toastify"

const BookingList = () => {

    let [bookingList, setBookingList] = useState([])

    useEffect(() => {
        axios.get("http://localhost:8080/booking")
            .then((res) => {
                console.log(res.data);
                setBookingList(res.data)

            })
    }, [])

    // let handleCancelTickets = (booking) => {
    //     axios.get(`http://localhost:8080/${booking.type}/${booking.refId}`)
    //         .then((res) => {
    //             return axios.patch(`http://localhost:8080/${booking.type}/${booking.refId}`, { seats: res.data.seats + booking.seats });
    //         })
    //         .then(() => {
    //             return axios.delete(`http://localhost:8080/booking/${booking.id}`);
    //         })
    //         .then(() => {
    //             toast.success("Tickets cancelled and seat count updated");
    //         })
    // };

    let handleCancelTickets = (booking) => {
        axios.get(`http://localhost:8080/${booking.type}/${booking.refId}`)
            .then((res) => {
                return axios.patch(`http://localhost:8080/${booking.type}/${booking.refId}`, { seats: res.data.data.seats + booking.seats });
            })
            .then(() => {
                return axios.delete(`http://localhost:8080/booking/${booking.id}`);
            })
            .then(() => {
                toast.success("Tickets cancelled and seat count updated");
            })
    };




    return (
        <div className="booking-list-container">
            <h1>Booking List</h1>
            <ToastContainer />
            {
                bookingList.map((tickets) => {
                    return (
                        <div key={tickets.id} className="booking-card">
                            <h1>{tickets.name}</h1>
                            <h2>Movie name : {tickets.title}</h2>
                            <h3>Phone: {tickets.phone}</h3>
                            <h3>No. of Seats: {tickets.seats}</h3>
                            <button onClick={() => handleCancelTickets(tickets)}>Cancel Ticket</button>

                        </div>
                    )
                })
            }
        </div>
    )

}
export default BookingList