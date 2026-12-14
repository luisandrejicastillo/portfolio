
"use client";

import { useSwiper } from "swiper/react";
import { PiCaretLeftBold, PiCaretRightBold } from "react-icons/pi";

const WorkSliderBtns = ({ containerStyles, btnStyles, iconStyles }) => {

    const swiper = useSwiper();

    return (
        <div className={containerStyles}>
            <button
                type="button"
                aria-label="Proyecto anterior"
                className={btnStyles}
                onClick={() => swiper.slidePrev()}
            >
                <PiCaretLeftBold className={iconStyles}/>
            </button>
            <button
                type="button"
                aria-label="Proyecto siguiente"
                className={btnStyles}
                onClick={() => swiper.slideNext()}
            >
                <PiCaretRightBold className={iconStyles}/>
            </button>
        </div>
    )
}

export default WorkSliderBtns;
