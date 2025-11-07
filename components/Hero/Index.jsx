import Image from "next/image";

import style from "./Hero.module.scss";

const Hero = function() {
    return (
        <section className={style["mt-hero"]}>
            <div className={style["mt-hero-left"]}>
                <Image src="/images/lady-with-dog-kitten.jpg" alt="Lady with dog and kitten" width="991" height="496" />
                <div className={style["hero-img-mask"]}>
                    <div className={style["img-mask-shape"]}></div>
                </div>
            </div>
            <div className={style["mt-hero-right"]}>
                <div className={style["mt-hero-content"]}>
                    <h1>Peace of mind for you and your&nbsp;pet</h1>
                </div>
            </div>
        </section>
    )
}

export default Hero;