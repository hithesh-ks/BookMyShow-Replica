import SimpleSlider from "./Carousel/SimpleSlider";
import EventList from "./Events/EventsList";
import MoviesList from "./MoviesList/MoviesList";
import { Outlet } from "react-router-dom";
import PremiereList from "./Premiere/PremiereList";
import MusicList from "./MusicList/MusicList";
import OutdoorEventList from "./OutdoorEvents/OutdoorEventList";

const HomePage = () => {
    return (
        <div>
            <SimpleSlider />
            <MoviesList />
            <EventList />
            <PremiereList />
            <MusicList />
            <OutdoorEventList />
            <Outlet />

        </div>
    )

}
export default HomePage;