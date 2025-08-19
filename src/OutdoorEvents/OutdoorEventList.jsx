import OutdoorEvent1 from "./OutdoorEventCard/OutdoorEvent1";
import OutdoorEvent2 from "./OutdoorEventCard/OutdoorEvent2";
import OutdoorEvent3 from "./OutdoorEventCard/OutdoorEvent3";
import OutdoorEvent4 from "./OutdoorEventCard/OutdoorEvent4";
import OutdoorEvent5 from "./OutdoorEventCard/OutdoorEvent5";

const OutdoorEventList = () => {
    return (
        <>

            <h1 id="outdoorevents">Outdoor Events</h1>
            <div className="ListofMovies">
                <OutdoorEvent1 />
                <OutdoorEvent2 />
                <OutdoorEvent3 />
                <OutdoorEvent4 />
                <OutdoorEvent5 />

            </div>

        </>
    )
}
export default OutdoorEventList;