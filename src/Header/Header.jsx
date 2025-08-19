
import { NavLink } from "react-router-dom";
import LocationDropdown from "./HeaderComponents/LocationDropdown";
import SimpleSearchBar from "./HeaderComponents/SimpleSearchBar";

const Header = () => {

    return (

        <header>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCQRljVyfj3UiMHupL1q-KarIA2U3vncvyxw&s" alt="logo" />

            <div className="center-section">
                <SimpleSearchBar />
                <LocationDropdown />
            </div>
            <NavLink to="/signup">Sign Up</NavLink>
        </header>
    )
}
export default Header;