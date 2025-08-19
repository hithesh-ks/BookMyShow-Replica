import PremiereCard1 from "./PremiereCard/PremiereCard1";
import PremiereCard2 from "./PremiereCard/PremiereCard2";
import PremiereCard3 from "./PremiereCard/PremiereCard3";
import PremiereCard4 from "./PremiereCard/PremiereCard4";
import PremiereCard5 from "./PremiereCard/PremiereCard5";

const PremiereList = () => {
    return (
        <>

            <div className="premiere-section">
                <img
                    className="premiere-banner"
                    src="https://assets-in.bmscdn.com/discovery-catalog/collections/tr:w-1440,h-120/premiere-banner-web-collection-202208191200.png"
                    alt="Premiere Banner"
                />
                <div className="premiere-text">
                    <h2><b>Premieres</b></h2>
                    <h3>Brand new releases every Friday</h3>
                </div>

                <div className="premierList">
                    <PremiereCard1 />
                    <PremiereCard2 />
                    <PremiereCard3 />
                    <PremiereCard4 />
                    <PremiereCard5 />
                </div>

            </div>

        </>
    )
}

export default PremiereList;