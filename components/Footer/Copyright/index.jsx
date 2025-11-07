import Image from "next/image";

import style from "./Copyright.module.scss";

const Copyright = function(){
    return (
        <section className={style["copyright-wrapper"]}>
            <div className="container">
                <div className={style["copyright"]}>
                    <div className={style["text"]}>
                        <p>More Th&gt;n is a trading name of EUI Limited. EUI Limited is a subsidiary of Admiral Group plc and is authorised and regulated by the Financial Conduct Authority (Firm reference number: 309378). These details can be confirmed by visiting the Financial Services Register, www.fca.org.uk/register. EUI Limited acts for, and on behalf of, other regulated insurance companies. Further details may be provided on request. Admiral Group plc is registered in England and Wales at Tŷ Admiral, David Street, Cardiff. CF10 2EH (Reg No: 03849958).</p>
                    </div>
                    <div className={style["logo"]}>
                        <Image src="/images/morethan_desktop.svg" alt="MoreThan Footer Logo" width="203" height="32" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Copyright;