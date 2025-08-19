import HomePage from "./HomePage";
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Movies from "./NavBar/NavBarComponents/Movies";
import Events from "./NavBar/NavBarComponents/Events";
import Activities from "./NavBar/NavBarComponents/Activities";
import Plays from "./NavBar/NavBarComponents/Plays";
import Sports from "./NavBar/NavBarComponents/Sports";
import Stream from "./NavBar/NavBarComponents/Stream";
import Listyourshow from "./NavBar/NavBarComponents/ListYourShow";
import GiftCards from "./NavBar/NavBarComponents/GIftCards";
import Corporates from "./NavBar/NavBarComponents/Corporates";
import Offers from "./NavBar/NavBarComponents/Offers";
import ErrorPage from "./NavBar/NavBarComponents/ErrorPage";
import ErrorLayout from "./ErrorLayout";
import LayoutPage from "./LayoutPage";
import Details from "./NavBar/NavBarComponents/Details";
import Booking from "./NavBar/NavBarComponents/Booking";
import BookingList from "./NavBar/NavBarComponents/BookingList";
import Signup from "./SignUp/SignUp";
import Login from "./SignUp/Login";



const App = () => {
    let router = createBrowserRouter([
        {
            path: "/",
            element: <LayoutPage />,
            children: [
                {
                    index: true,
                    element: <HomePage />
                },
                {
                    path: "/movies",
                    element: <Movies />
                },
                {
                    path: "/events",
                    element: <Events />
                },
                {
                    path: "/activities",
                    element: <Activities />
                },
                {
                    path: "/plays",
                    element: <Plays />
                },
                {
                    path: "/sports",
                    element: <Sports />
                },
                {
                    path: "/stream",
                    element: <Stream />
                },
                {
                    path: "/listyourshow",
                    element: <Listyourshow />
                },
                {
                    path: "/giftcards",
                    element: <GiftCards />
                },
                {
                    path: "/corporates",
                    element: <Corporates />
                },
                {
                    path: "/offers",
                    element: <Offers />
                },
                {
                    path: "/details/:type/:id",
                    element: <Details />
                },
                {
                    path: `/booking/:type/:id`,
                    element: <Booking />
                },
                {
                    path: `/bookingList`,
                    element: <BookingList />
                },

            ]
        },
        {
            path: "*",
            element: <ErrorLayout />,
            children: [
                { path: '*', element: <ErrorPage /> }
            ]
        }
        , {
            path: "/signup",
            element: <Signup />
        }, {
            path: "/login",
            element: <Login />
        }

    ])
    return (
        <div>
            <RouterProvider router={router}></RouterProvider>
        </div>
    )

}
export default App;