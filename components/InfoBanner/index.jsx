import Image from "next/image";

import style from "./InfoBanner.module.scss";
import { useState } from "react";
import { ICONS } from "@/utils/svg-icons";

const InfoBanner = function ({ title, showIcon, children }) {
  return (
    <div className={style["info-banner"]}>
        <div className={style["header"]}>
            {showIcon && <span className={style["icon"]}>{ICONS.exclamation}</span>}
            <h3>{title}</h3>
        </div>
        <div className={style["content"]}>
            {children}
        </div>
    </div>
  )
}

export default InfoBanner;