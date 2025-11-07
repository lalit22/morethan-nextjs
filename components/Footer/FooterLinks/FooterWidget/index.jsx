// import Image from "next/image";

import style from "./FooterWidget.module.scss";
// import { ICONS } from "@/utils/svg-icons";

const FooterWidget = function({title, children}){
    return (
        <>
            <div className={style["footer-widget"]}>
                <h3>{title}</h3>
                <div className={style["content"]}>
                    {children}
                </div>
            </div>
        </>
    )
}

export default FooterWidget;