import ButtonRound from "@/components/Buttons/ButtonRound";
import CTABanner from "@/components/CTABanner";
import Intro from "@/components/Intro";
import Head from "next/head";

export const metadata = {
  title: "Basic Cover | MORE THAN",
  // description: "More T",
};

export default function BasicPetInsurance() {
  return (
    <>
      <Intro>
        <h2>Pet insurance</h2>
        <p>What is Basic cover?</p>
      </Intro>
      <div className="container narrow">
        <CTABanner>
          <div className="content">
                <h3 className="mb-none">Ready to start a pet insurance quote?</h3>
            </div>
            <div className="buttons">
                <ButtonRound title="Get a Quote" hasIcon={true} className="green solid full-rounded" />
            </div>
        </CTABanner>

        <h2>Find out what's included in this cover level</h2>
        <h3 className="mt-sml">What is my pet covered for?</h3>
        <p><strong>Vet Fees</strong></p>
        <p>At any time, just like us, our pets can fall ill or have an accident resulting in costly vet fees and treatments to get them back on their paws. You can claim up to £1,500 or £3,000 for each new medical condition for up to 12 months from the first treatment or until the vet fee limit is reached whichever happens first. If you make a claim and have any remaining cover benefits you wish to use in the next policy year, you must renew your policy with us and there must be no break in cover.</p>
        <p><strong>Accidental Damage</strong></p>
        <p>If while you're visiting someone else's property your pet causes accidental damage to their personal property, then you can claim up to £500.</p>
        <p><strong>Third Party Legal Liability</strong></p>
        <p>For dog owners, the legal responsibility for injury to others or damage to someone's property lies with you. For that reason, we offer third party legal liability cover for up to £1,000,000 for added peace of mind. Exclusions apply.</p>
        <p><strong>Lost and Found</strong></p>
        <p>If your pet goes missing, you can claim up to £1,000 for advertising and up to £1,000 for a reward for their safe return. If your pet is permanently lost or stolen, you can claim their purchase or donation price, up to £1,000.</p>
        <p><strong>Emergency Boarding</strong></p>
        <p>If you fall ill and you're in the hospital on medical advice for a period of more than 4 days in a row and no other member of your family is able to look after your pet, then you can claim up to £1,000 to cover the boarding costs for the whole of your hospital stay.</p>
        <p><strong>Farewell cover</strong></p>
        <p>If your pet has to be put to sleep by a vet, you'll be covered for the cost of cremation or burial up to £150.</p>
        <p><strong>Pets abroad</strong></p>
        <p>If you take your pet on holiday and they fall ill, we'll cover the cost of vet care abroad in certain European countries up to your chosen vet fee limit.</p>

        <h3 className="mt-sml">What isn't my pet covered for?</h3>
        <p>When claims for a medical condition have reached the vet fees limit then payments will stop for that condition and it is excluded from future claims.</p>
        <p>Any changes you or your vet notice in the health or behaviour of your pet before this policy started.</p>
        <p>Any illnesses occurring within the first 14 days of your cover start date.</p>
        <p>Any accidents within the first 48 hours of your cover start date.</p>
        <p>Any treatment for cruciate ligament (within the knee) problems within the first 14 days of your cover start date will not be covered.</p>
        <p>Other exclusions apply. Please see policy booklet for full details.</p>

        <h3 className="mt-sml">Why do pets cost more to insure as they get older?</h3>
        <p>Like us, as pets get older, sadly they're more likely to get ill. That's why your renewal price may increase each year, and your co-insurance amount will be applied at the renewal following your pets 9th birthday.</p>
        <p>Unfortunately, once a pet has been taken ill, in general, they're more likely to get ill again. That's why, if a claim is paid, the price you will pay next year can increase significantly.</p>
        <p>It's important you budget for renewal prices to increase as your pet gets older. How much they go up is different for everyone and depends on things like your pet's breed, their age and health, and over time your renewal price can increase by considerable amounts.</p>
        <p><strong>You can read the full policy terms and conditions in our Policy wording document. You can find this in our <a href="#">policy documents section.</a></strong></p>
      </div>
    </>
  );
}
