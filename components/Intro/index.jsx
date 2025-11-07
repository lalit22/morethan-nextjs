import Image from "next/image";

import style from "./Intro.module.scss";

const Intro = function({className="",children}) {
    return (
        <section className={`pt-med`}>
            <div className="container narrow">
                <div className={`${style["intro-header"]} ${className}`}>
                    {children}
                </div>
            </div>
        </section>
    )
}

export default Intro;