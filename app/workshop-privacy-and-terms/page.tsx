import type { Metadata } from "next";

import { LegalDocument } from "@/components/legal/LegalDocument";
import { site } from "@/lib/site";

const pagePath = "/workshop-privacy-and-terms";

export const metadata: Metadata = {
  title: "Workshop Privacy and Terms",
  description: `How ${site.name} handles information for workshops, events, and training programs, and the terms that apply when you register or attend.`,
  alternates: { canonical: pagePath },
};

export default function WorkshopPrivacyAndTermsPage() {
  return (
    <LegalDocument title="Workshop Privacy and Terms">
      <p>
        {site.legalName} (“we”, “us”) is an incorporated company. This page explains how we collect,
        use, and share information when you register for, apply to, or attend workshops, events, or
        training programs organised or co-hosted by {site.legalName}. It also sets out the terms
        that apply to those programs.
      </p>
      <p>
        Our general <a href="/privacy">Privacy Policy</a> and <a href="/terms">Terms of Use</a> still
        apply to the website. If there is a conflict for workshop, event, or training registration,
        this page controls.
      </p>

      <h2>Who we are</h2>
      <p>
        LaverageAI provides AI workshops, training, implementation, and advisory for businesses. The
        founder is {site.founder}. For privacy questions or questions about these terms, email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Information we collect</h2>
      <p>
        When registering for workshops, events, or training programs organised or co-hosted by
        LaverageAI, we may collect:
      </p>
      <ul>
        <li>Full name and contact information</li>
        <li>Professional profiles, including LinkedIn</li>
        <li>Professional status and business ownership information</li>
        <li>Business name, description, website, and social media profiles</li>
        <li>Experience and familiarity with AI tools, including Claude Cowork</li>
        <li>Business needs, operational challenges, and automation interests</li>
        <li>Language preferences and proficiency</li>
        <li>
          Email addresses associated with promotional subscriptions and relevant eligibility
          information
        </li>
        <li>Registration, participation, and attendance records</li>
      </ul>
      <p>
        If you use this website, our host may also store technical logs such as IP address and
        browser type. We do not create user accounts for the marketing site.
      </p>

      <h2>How we use your information</h2>
      <p>We may use this information to:</p>
      <ul>
        <li>Verify eligibility and assess applications</li>
        <li>Select participants and manage workshop capacity</li>
        <li>Understand participants’ business needs and technical experience</li>
        <li>Tailor workshop content, demonstrations, and learning materials</li>
        <li>Determine appropriate languages for workshop delivery</li>
        <li>
          Facilitate access to complimentary subscriptions and promotional benefits through
          Anthropic
        </li>
        <li>Communicate registration decisions, event logistics, and follow-up resources</li>
        <li>Improve future workshops, educational initiatives, and services</li>
        <li>Keep the website and registration process secure and working</li>
      </ul>

      <h2>Information sharing with partners</h2>
      <p>
        If a workshop, event, or training program is co-hosted, the co-hosts will have access to
        your information. LaverageAI may share relevant registration and attendance information
        with authorised event co-hosts and partners, including DeployShift, for the purposes of
        participant selection, event coordination, and workshop delivery.
      </p>
      <p>
        Participant information, including names, email addresses, and attendance records, may also
        be shared with Anthropic where necessary to verify eligibility, administer promotional
        benefits, and facilitate access to complimentary Claude Max subscriptions.
      </p>
      <p>
        Registration may also be collected through event platforms we use to manage applications.
        Those platforms, and our website providers, process data under their own terms. We do not
        sell personal information. Marketing communications from LaverageAI or participating
        partners require separate, voluntary consent.
      </p>

      <h2>Confidential business information</h2>
      <p>
        Participants are encouraged to provide only general descriptions of their business
        activities and automation needs. Please refrain from submitting confidential business
        information, customer data, financial records, passwords, or other sensitive information
        through registration forms or during workshop demonstrations.
      </p>
      <p>
        If you do share documents, workflows, or examples with us, you remain the owner. You confirm
        you have the right to share them. We use them only to prepare and deliver the workshop or
        related work you asked for. Training covers how to use tools such as Claude and ChatGPT
        without putting confidential information into systems that are not approved by your
        organisation. You stay responsible for your internal policies, your tool licences, and the
        decisions your team makes with AI output.
      </p>

      <h2>Complimentary subscriptions and promotional benefits</h2>
      <p>
        Some workshops may include complimentary Claude Max subscriptions or other promotional
        benefits administered with Anthropic. Eligibility is not guaranteed. Access depends on the
        program rules for that event and on confirmation by Anthropic or the relevant partner. We
        may share the information needed to verify eligibility and deliver those benefits, as
        described above.
      </p>

      <h2>Registration and participation</h2>
      <p>
        Submitting a registration or application does not guarantee a place. We may select
        participants, manage capacity, and communicate a decision. Attendance may be recorded.
        Content in a workshop is for education. It is not legal, financial, or technical advice, and
        it is not a promise that a particular AI tool is right for your business.
      </p>
      <p>
        A paid engagement, such as contracted training or implementation, starts only when both
        sides agree the work, the fee, and how we will handle your data. Free or complimentary
        events do not create that kind of contract by themselves.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Do not misuse the registration process or a workshop: no submitting false details to harass
        anyone, no sharing another person’s confidential information, and no using a session to
        disrupt other participants.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Registration, participation, and attendance records are kept only as long as we need them to
        run the program, administer promotional benefits, improve future workshops, or meet a legal
        obligation. You can ask us to delete your information, unless we still need it for a
        contract, invoice, partner reporting, or the law.
      </p>

      <h2>Your choices</h2>
      <p>
        Email <a href={`mailto:${site.email}`}>{site.email}</a> to access, correct, or delete
        information we hold about you, or to ask how it is used. If you are in a region with
        additional privacy rights, we will honour a valid request. You can withdraw marketing
        consent at any time. Event and registration messages may still be sent where needed to run
        a program you applied to or attended.
      </p>

      <h2>Children</h2>
      <p>Workshops and this site are for businesses and are not directed at children under 16.</p>

      <h2>Liability</h2>
      <p>
        Workshops, events, and this site are provided as is. To the extent the law allows,{" "}
        {site.legalName} is not liable for losses that come from attending a workshop, using
        workshop materials, or using or being unable to use the website. Paid work is covered by the
        contract for that work.
      </p>

      <h2>Changes</h2>
      <p>
        If this page changes in a material way, we will update the date at the top of this page.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about workshop privacy or these terms:{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalDocument>
  );
}
