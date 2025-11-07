import Image from "next/image";

import style from "./Breadcrumb.module.scss";
import { ICONS } from "@/utils/svg-icons";

const Breadcrumb = function(){
    return (
        <>
            <section className={`${style["footer-breadcrumb"]}`}>
                <div className="container">
                    <div className={style["footer-breadcrumb-container"]}>
                        <div className={style["breadcrumb-left"]}>
                            <nav>
                                <ul>
                                    <li className={style["footer-logo"]}><a href="/"><Image src="/images/morethan_desktop.svg" alt="MoreThan footer logo" width="203" height="32" /></a></li>
                                    <li>
                                        <span className={style["icon"]}>{ICONS.chevronRight}</span>
                                        <a href="/">Homepage</a>
                                    </li>
                                    <li>
                                        <span className={style["icon"]}>{ICONS.chevronRight}</span>
                                        <p>Contact Us</p>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                        <div className={style["breadcrumb-right"]}>
                            <button type="button" className={style["back-to-top"]}>Back to top {ICONS.caretUp}</button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Breadcrumb;