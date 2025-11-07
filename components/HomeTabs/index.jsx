"use client";

import Image from "next/image";

import style from "./HomeTabs.module.scss";
import ButtonRound from "../Buttons/ButtonRound";
import { useState } from "react";
import InfoBanner from "../InfoBanner";
import CTABanner from "../CTABanner";

const HomeTabs = function ({ title, className, ...props }) {
	const [insuranceType,setInsuranceType] = useState("");
	const [policyType,setPolicyType] = useState("");
  const [policyTime,setPolicyTime] = useState("");

  const insuranceTypeHandler = (type) => {
    setPolicyType("");
    setPolicyTime("");
    setInsuranceType(type);
  }

  const policyTypeHandler = (type) => {
    setPolicyTime("");
    setPolicyType(type);
  }

  const policyTimeHandler = (type) => {
    setPolicyTime(type);
  }

  return (
    <section>
      <div className="container narrow">
        <h2 className="pb-sml text-center">Which insurance product would you like to talk to us about today?</h2>
        <div className={`${style["tabs"]} mb-med`}>
            <ButtonRound onClick={() => insuranceTypeHandler("pet")} isActive={insuranceType === "pet" ? true:false} className={style["buttons"]} type="button" title="Pet Insurance" />
            <ButtonRound onClick={() => insuranceTypeHandler("home")} isActive={insuranceType === "home" ? true:false} className={style["buttons"]} type="button" title="Home Insurance" />
            <ButtonRound onClick={() => insuranceTypeHandler("landlord")} isActive={insuranceType === "landlord" ? true:false} className={style["buttons"]} type="button" title="Landlord Insurance" />
            <ButtonRound onClick={() => insuranceTypeHandler("other")} isActive={insuranceType === "other" ? true:false} className={style["buttons"]} type="button" title="Other" />
        </div>

				{(insuranceType !== "other" && insuranceType !== "" ) && <>
					<h2 className="pb-sml text-center">Would you like to start a new policy or get help with an existing one?</h2>
					<div className={`${style["tabs"]} mb-med`}>
							<ButtonRound onClick={() => policyTypeHandler("new")} isActive={policyType === "new" ? true:false} className={style["buttons"]} type="button" title="Set up a new policy" />
							<ButtonRound onClick={() => policyTypeHandler("existing")} isActive={policyType === "existing" ? true:false} className={style["buttons"]} type="button" title="Manage existing policy" />
					</div>
				</>}


        {(insuranceType === "pet" && policyType === "new") && <CTABanner>
          <div className="content">
                <h3 className="mb-none">Ready to start a pet insurance quote?</h3>
            </div>
            <div className="buttons">
                <ButtonRound title="Get a Quote" hasIcon={true} className="green solid full-rounded" />
            </div>
        </CTABanner>}       

        {(insuranceType === "pet" && policyType === "existing" ) && <>
					<h2 className="pb-sml text-center">When did your policy start or renew?</h2>
					<div className={`${style["tabs"]} mb-med`}>
							<ButtonRound onClick={() => policyTimeHandler("before")} isActive={policyTime === "before" ? true:false} className={style["buttons"]} type="button" title="Before 19th August 2024" />
							<ButtonRound onClick={() => policyTimeHandler("after")} isActive={policyTime === "after" ? true:false} className={style["buttons"]} type="button" title="After 19th August 2024" />
					</div>
				</>}

        {(insuranceType === "pet" && policyType === "existing" && policyTime === "before") && <InfoBanner title="Important product update" showIcon={true}>
					<p className="pb-sml pt-sml">To help you manage your existing MORE THAN pet policy, <a rel="nofollow" href="https://www.rsainsurance.co.uk/more-than-existing-customers">we will transfer you to RSA</a> (Royal &amp; Sun Alliance Insurance Ltd) who are continuing to administer your existing policy. Here you will be able to find the MORE THAN support you&nbsp;need.</p>
					<ButtonRound title="Go to RSA" className="green half-rounded single-item text-left" hasIcon={true} />
				</InfoBanner>}

        {(insuranceType === "home" && policyType === "new") && <InfoBanner title="Important product update" showIcon={true}>
					<p className="pt-sml pb-sml">MORE THAN are no longer offering home insurance policies to new or renewing customers, but Admiral are here to help. For more information, visit <a className="green" href="https://www.admiral.com/home-insurance">Admiral Home&nbsp;Insurance</a>.</p>
					<ButtonRound title="Go to Admiral" className="green half-rounded single-item text-left" hasIcon={true} />
				</InfoBanner>}

        {(insuranceType === "home" && policyType === "existing" ) && <>
					<h2 className="pb-sml text-center">When did your policy start?</h2>
					<div className={`${style["tabs"]} mb-med`}>
							<ButtonRound onClick={() => policyTimeHandler("before")} isActive={policyTime === "before" ? true:false} className={style["buttons"]} type="button" title="My MORE THAN policy started or renewed before 24th July 2024" />
							<ButtonRound onClick={() => policyTimeHandler("after")} isActive={policyTime === "after" ? true:false} className={style["buttons"]} type="button" title="I have received a renewal notice from Admiral with a policy start date of 24th July 2024 or onwards" />
					</div>
				</>}

        {(insuranceType === "home" && policyType === "existing" && policyTime === "before") && <InfoBanner title="Important product update" showIcon={true}>
					<p className="pb-sml pt-sml">To help you manage your existing MORE THAN home insurance policy, <a className="green" rel="nofollow" href="https://www.rsainsurance.co.uk/more-than-existing-customers/">we will transfer you to RSA</a> (Royal &amp; Sun Alliance Insurance Ltd) who are continuing to administer your existing policy. Here you will be able to find the MORE THAN support you&nbsp;need.</p>
					<ButtonRound title="Go to RSA" className="green half-rounded single-item text-left" hasIcon={true} />
				</InfoBanner>}

        {(insuranceType === "home" && policyType === "existing" && policyTime === "after") && <InfoBanner title="Important product update" showIcon={true}>
					<p className="pb-sml pt-sml">From 24th July 2024, MORE THAN are no longer offering home insurance policies to new or renewing customers, but Admiral are here to help. If you've received a renewal notice from Admiral and would like to discuss it, please <a className="green" href="https://www.admiral.com/contact-us/home">contact&nbsp;Admiral</a>.</p>
					<ButtonRound title="Go to Admiral" className="green half-rounded single-item text-left" hasIcon={true} />
				</InfoBanner>}


        {(insuranceType === "landlord" && policyType === "new") && <InfoBanner title="Important product update" showIcon={true}>
					<p className="pt-sml">From 29 February 2024, MORE THAN no longer offers landlord or commercial landlord insurance to new or renewing&nbsp;customers.</p>
          <p className="pb-sml">Admiral is an organisation that offers similar products. You can find more information about their Landlord Insurance product, as well as get a personalised quote from <a className="green" href="https://www.admiral.com/home-insurance/landlord?media=LL100">admiral.com</a></p>
					<ButtonRound title="Go to Admiral" className="green half-rounded single-item text-left" hasIcon={true} />
				</InfoBanner>}

        {(insuranceType === "landlord" && policyType === "existing") && <InfoBanner title="Important product update" showIcon={true}>
					<p className="pt-sml">From 29 February 2024, MORE THAN no longer offers landlord or commercial landlord insurance to new or renewing&nbsp;customers.</p>
          <p className="pb-sml">If you're currently a MORE THAN customer, there's nothing to worry about. Royal Sun Alliance will cover your policy for its remaining term. Everything else will stay exactly the same. To get in touch or make changes to your policy, visit the <a className="green" rel="nofollow" href="https://www.rsainsurance.co.uk/more-than-existing-customers/">RSA website</a>.</p>
					<ButtonRound title="Go to RSA" className="green half-rounded single-item text-left" hasIcon={true} />
				</InfoBanner>}

        {insuranceType === "other" && <InfoBanner title="Important product update" showIcon={true}>
					<p className="pt-sml pb-sml">For queries on any other MORE THAN product, <a className="green" href="http://www.rsainsurance.co.uk/more-than-existing-customers/">we will transfer you to RSA</a> (Royal &amp; Sun Alliance Insurance Ltd) who will be able to help&nbsp;you.</p>
					<ButtonRound title="Go to RSA" className="green half-rounded single-item text-left" hasIcon={true} />
				</InfoBanner>}
				
        
      </div>
    </section>
  );
};

export default HomeTabs;
