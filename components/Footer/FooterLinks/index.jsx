// import Image from "next/image";

import style from "./FooterLinks.module.scss";
import FooterWidget from "./FooterWidget";
import { ICONS } from "@/utils/svg-icons";

const FooterLinks = function(){
    return (
        <>
            <section className={style["footer-wrapper"]}>
                <div className="container">
                    <div className={style["footer-container"]}>
                        <div className={`${style["footer-col"]} ${style["wide"]}` }>
                            <FooterWidget title="About us">
                                <ul className={style["footer-links"]}>
                                    <li><a href="#">Sitemap</a></li>
                                    <li><a href="#">Cookie Policy</a></li>
                                    <li><a href="#">Accessibility</a></li>
                                    <li><a href="#">Conditions of Use</a></li>
                                    <li><a href="#">Your Privacy and Security</a></li>
                                </ul>
                            </FooterWidget>
                        </div>
                        <div className={`${style["footer-col"]} ${style["wide"]}` }>
                            <FooterWidget title="Help and support">
                                <ul className={style["footer-links"]}>
                                    <li><a href="#">Contact Us</a></li>
                                    <li><a href="#">FAQs</a></li>
                                    <li><a href="#">Manage Your Policy</a></li>
                                    <li><a href="#">Complaint Information</a></li>
                                    <li><a href="#">Make A Claim</a></li>
                                </ul>
                            </FooterWidget>
                        </div>
                        <div className={`${style["footer-col"]}`}>
                            <FooterWidget title="Find Us">
                                <ul className={style["social-links"]}>
                                    <li><a href="#">{ICONS.twitter}<span>Twitter</span></a></li>
                                    <li><a href="#">{ICONS.facebook}<span>Facebook</span></a></li>
                                    <li><a href="#">{ICONS.youtube}<span>YouTube</span></a></li>
                                </ul>
                            </FooterWidget>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default FooterLinks;