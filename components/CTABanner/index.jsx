import Image from "next/image";

import "./CTABanner.scss";
import ButtonRound from "../Buttons/ButtonRound";

const CTABanner = function({children}) {
    return (
        <div className="cta-banner">
            {children}
        </div>
    )
}

export default CTABanner;