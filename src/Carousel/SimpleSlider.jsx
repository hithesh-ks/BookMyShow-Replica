import React from "react";
import Slider from "react-slick";

export default function SimpleSlider() {
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
    };
    return (
        <Slider {...settings}>
            <div>
                <img src="https://assets-in-gm.bmscdn.com/promotions/cms/creatives/1744877848242_revplaycard1240x300.jpg" alt="" />
            </div>
            <div>
                <img src="https://assets-in-gm.bmscdn.com/promotions/cms/creatives/1751971640134_msweb.jpeg" alt="" />
            </div>
            <div>
                <img src="https://assets-in-gm.bmscdn.com/promotions/cms/creatives/1751623992834_josephandtheamazingtechnicolordesktop.png" alt="" />
            </div>
            <div>
                <img src="https://assets-in-gm.bmscdn.com/promotions/cms/creatives/1751268402268_weblawofkarmadecodedjayarowtalkbengaluru.jpg" alt="" />
            </div>

        </Slider>
    );
}