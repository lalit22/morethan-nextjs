import Image from "next/image";

import style from "./ButtonRound.module.scss";
import "./ButtonRound.scss";
import { ICONS } from "@/utils/svg-icons";

const ButtonRound = function({title, isActive, className="",hasIcon=false,...props}) {
    return (
        <button className={`round-btn ${isActive ? "active":""} ${className}`} {...props}><span className="button-text">{title}</span> {hasIcon && <span className="icon">{ICONS.chevronRight}</span>}</button>
    )
}

export default ButtonRound;