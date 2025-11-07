import Image from "next/image";

import style from "./Header.module.scss";

const Header = function() {
    return (
        <header className={style["mt-header"]}>
            <nav className={`${style["mt-nav"]} container`}>
                <div className={style["logo"]}><a href="/">
                    <Image src="/images/more-than-white-logo.svg" alt="MoreThan white logo" width="203" height="32" />
                </a>
                </div>
                <div className={style["primary-nav"]}>
                    <ul>
                        <li><a href="#">Pet</a></li>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Landlord</a></li>
                        <li><a href="#">More</a></li>
                    </ul>
                </div>
                <div className={style["secondary-nav"]}>
                    <ul>
                        <li><a href="#">Contact Us</a></li>
                    </ul>
                </div>
            </nav>
        </header>
    )
}

export default Header;