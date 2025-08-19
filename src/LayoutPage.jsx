
import Header from "./Header/Header";
import Navbar from "./NavBar/Navbar";
import { Outlet, useLocation } from "react-router-dom";
const LayoutPage = () => {
    // const location = useLocation();
    // const showSlider = location.pathname === `/`;

    return (
        <div>
            <Header />
            <Navbar />
            <Outlet />

        </div>
    )

}
export default LayoutPage;