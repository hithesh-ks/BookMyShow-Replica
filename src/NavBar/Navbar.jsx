import { NavLink } from "react-router-dom";
const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="nav-left">
                <NavLink to="movies">Movies</NavLink>
                <NavLink to="stream">Streams</NavLink>
                <NavLink to="events">Events</NavLink>
                <NavLink to="plays">Plays</NavLink>
                <NavLink to="sports">Sports</NavLink>
                <NavLink to="activities">Activities</NavLink>
            </div>

            <div className="nav-right">
                <NavLink to="listyourshow">ListYourShow</NavLink>
                <NavLink to="corporates">Corporates</NavLink>
                <NavLink to="offers">Offers</NavLink>
                <NavLink to="giftcards">Gift Cards</NavLink>
                <NavLink to="bookingList">Booking List</NavLink>

            </div>
        </nav>
    )
}
export default Navbar;