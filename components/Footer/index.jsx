import Image from "next/image";

import style from "./Footer.module.scss";
import { ICONS } from "@/utils/svg-icons";
import Breadcrumb from "./Breadcrumb";
import FooterLinks from "./FooterLinks";
import Copyright from "./Copyright";

const Footer = function(){
    return (
        <>
            <Breadcrumb />
            <FooterLinks />
            <Copyright />
        </>
    )
}

export default Footer;