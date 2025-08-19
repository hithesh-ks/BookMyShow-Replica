import MusicCard1 from "./MusicCard/MusicCard1";
import MusicCard2 from "./MusicCard/MusicCard2";
import MusicCard3 from "./MusicCard/MusicCard3";
import MusicCard4 from "./MusicCard/MusicCard4";
import MusicCard5 from "./MusicCard/MusicCard5";

const MusicList = () => {
    return (
        <>

            <h1 id="RecomendedMovies">Your Music Studio</h1>
            <div className="ListofMovies">
                <MusicCard1 />
                <MusicCard2 />
                <MusicCard3 />
                <MusicCard4 />
                <MusicCard5 />
            </div>

        </>
    )
}
export default MusicList;