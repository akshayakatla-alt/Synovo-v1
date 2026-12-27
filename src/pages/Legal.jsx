import { useLocation } from "react-router-dom";

const placeholder = (text) => `[${text}]`;

const documents = {
  privacy: {
    title: "Privacy Policy Draft",
    intro: "Draft for founder and Indian legal review. This document describes the current SYNOVO V1.0 website and is not a final legal notice.",
    sections: [
      ["Draft status and scope", "This draft is intended to explain how SYNOVO handles personal information through the public website, careers portal, early access form and administrative interface. It does not constitute legal advice or a representation that SYNOVO has completed legal or regulatory compliance review."],
      ["Entity and contact placeholders", `The website operator is ${placeholder("LEGAL ENTITY NAME")}, an early-stage Indian startup. Official legal entity details, registered office, governing jurisdiction, official contact email and grievance officer details are not yet confirmed. Replace ${placeholder("OFFICIAL CONTACT EMAIL")}, ${placeholder("POSTAL ADDRESS")} and ${placeholder("GRIEVANCE OFFICER NAME AND EMAIL")} before publication.`],
      ["Personal information collected", "Depending on how you use the website, SYNOVO may collect: name, email address, phone number, organization, job role, company size, project or partnership details, AI security requirements, messages and privacy consent; candidate name, contact details, education, graduation year, experience, skills, LinkedIn or portfolio links, availability, cover letter and resume files; and administrator account details. Technical session information may also be processed to operate the website."],
      ["How information is used", "SYNOVO uses personal information to respond to business and partnership enquiries, review early access requests, evaluate and administer candidate applications, schedule interviews, manage recruitment, operate and secure the website, maintain audit records, communicate about a request and comply with applicable law. SYNOVO does not use the current website to provide a working AI service or to train a public AI model."],
      ["Early access registrations", "The early access form collects full name, work email, company name, job role, company size, AI security requirements, an optional message and privacy consent. Requests are stored in SQLite for administrative review and product discovery. Submission does not create an account, guarantee access or establish a service relationship."],
      ["Business and partnership enquiries", "Business and partnership forms collect the information needed to respond to an enquiry, including contact details, organization, enquiry type, project or collaboration details and consent. These records are stored in SQLite and may be reviewed by authorized administrators."],
      ["Candidate applications and resume storage", "Candidate application records are stored in SQLite. Resume files are stored in the configured local resume directory, not in the database. Administrative resume access requires authentication. Resume uploads are validated for permitted file type, size and content, and are not publicly accessible through the website."],
      ["Cookies and session management", "The website uses a server-side session cookie named synovo.sid to maintain administrative authentication and CSRF protection. The session cookie is HTTP-only and is configured for secure use in production. A CSRF token is associated with the session for unsafe requests. The current website does not intentionally use advertising or cross-site tracking cookies. Google Fonts is loaded from Google's font service and may receive standard browser and network information, including an IP address, when the font stylesheet or font files are requested."],
      ["Third-party services actually used", "The current website may use an optional SMTP service for notifications only when SMTP credentials are configured. If SMTP is absent, email notification is disabled. Google Fonts is used for typography. The selected hosting provider, reverse proxy, backup provider and storage provider are deployment decisions and must be identified in the final policy by the founder. SYNOVO does not currently claim an analytics, advertising, payment, CRM or AI model integration."],
      ["Legal bases and Indian context", "SYNOVO will process personal information for the purposes described where permitted by applicable Indian law, including consent, contract-related processing, legitimate business interests, legal obligations or other grounds recognized by law. This draft refers to applicable provisions of the Digital Personal Data Protection Act, 2023 and rules made thereunder, but no legal or regulatory compliance is claimed until the final entity, processing purposes, notices and legal review are completed."],
      ["Sharing and disclosure", "Personal information may be accessed by authorized SYNOVO administrators and service providers that support hosting, storage, email or security operations, subject to appropriate contractual and access controls. Information may be disclosed where required by law, court or government order, or to protect the rights, safety or security of SYNOVO, users or others. SYNOVO does not sell personal information."],
      ["International transfers", "Data may be processed outside India if a hosting, storage or email provider uses infrastructure outside India. The final policy must identify the actual provider locations and applicable transfer safeguards. No cross-border transfer is represented as legally verified in this draft."],
      ["Retention", "Candidate records and resume files are designed for a 365-day candidate retention period. This period is subject to founder approval and may be changed only through an approved configuration and legal review. Other enquiry and early access records are retained for the period reasonably needed to respond, administer the relationship, maintain security and meet legal obligations. Records may be retained longer where law requires or a dispute or security incident reasonably requires it."],
      ["Security and access controls", "The current application uses bcrypt password hashing, server-side sessions, CSRF validation, protected administrative routes, Helmet security headers, CORS controls, input validation, rate limits, resume file validation and audit logging. Access to candidate resumes and administrative data is restricted to authenticated administrators. HTTPS termination and persistent storage access controls are hosting responsibilities. These measures do not guarantee absolute security."],
      ["Correction and deletion requests", "To request correction or deletion of personal information, send a clear request to [OFFICIAL CONTACT EMAIL] with your name, the email used with SYNOVO, the relevant form or application reference and the requested change. SYNOVO may ask for reasonable verification and may retain information where required by law or for legitimate dispute, security or audit purposes. The current public website does not provide a self-service correction or deletion endpoint."],
      ["Rights and grievances", "Subject to applicable law, you may request access, correction or deletion, withdraw consent for future processing and raise a grievance. A final grievance officer and process must be approved. Until then, contact [GRIEVANCE OFFICER NAME AND EMAIL] or [OFFICIAL CONTACT EMAIL]. A complaint may also be directed to the competent Indian authority when applicable."],
      ["Children's information", "The website is intended for business users, prospective employees and adult professionals. SYNOVO does not knowingly collect personal information from children without appropriate lawful consent. If you believe a child has submitted information, contact [OFFICIAL CONTACT EMAIL]."],
      ["Policy changes", "SYNOVO may update this draft to reflect actual processing, legal requirements or website changes. The final published version will show an approved effective date and revision history."],
      ["Founder and legal review", "Before publication, the founder and appropriate Indian legal adviser must confirm the legal entity, official contact and postal address, grievance officer, applicable legal bases, retention periods, processors, hosting locations, transfer safeguards, jurisdiction and final notice wording."]
    ]
  },
  terms: {
    title: "Terms and Conditions Draft",
    intro: "Draft for founder and Indian legal review. These terms govern use of the SYNOVO V1.0 website and are not a final contract.",
    sections: [
      ["Draft status", "These terms are a draft for founder and appropriate legal review. They do not constitute legal advice and must not be published until the entity, governing law, jurisdiction, contact details and liability provisions are confirmed."],
      ["Acceptance", "By accessing or using this website, you agree to these terms. If you do not agree, do not use the website. These terms apply to website visitors, applicants, early access requesters and persons submitting business or partnership enquiries."],
      ["Website operator placeholder", `The website is operated by ${placeholder("LEGAL ENTITY NAME")}, an early-stage Indian startup. Replace ${placeholder("LEGAL ENTITY NAME")}, ${placeholder("REGISTERED OFFICE ADDRESS")} and ${placeholder("OFFICIAL CONTACT EMAIL")} before publication.`],
      ["Permitted use", "You may use the website for lawful information, recruitment, business enquiry, partnership enquiry and early access purposes. You must provide accurate information and comply with applicable law."],
      ["Website usage restrictions", "You must not attempt unauthorized access; interfere with, disrupt or overload the website; introduce malware or malicious code; bypass security controls; scrape or automate access beyond normal use; impersonate another person; submit unlawful, defamatory, infringing or harmful content; upload a resume containing malware or data you are not authorized to provide; or misuse applicant, enquiry or administrative information."],
      ["Account and administrative access", "Administrative access is restricted to authorized users. You must keep credentials confidential and notify [OFFICIAL CONTACT EMAIL] of suspected compromise. SYNOVO may suspend access for security, misuse or legal reasons."],
      ["Candidate applications", "Submitting a candidate application does not guarantee an interview, offer or employment. SYNOVO may verify information, manage application status and schedule interviews. Candidate data is handled under the Candidate Privacy Notice Draft."],
      ["Early access requests", "Early access submission records interest only. It does not create a license, subscription, SLA, guarantee of availability or right to receive a product. SYNOVO may reject, defer or discontinue any proposed product or program."],
      ["Product development disclaimers", "SYNOVO AI Firewall, SYNOVO BlastRadius and other upcoming AI products are under development. Product descriptions, architecture diagrams and roadmap statements are conceptual and may change. No AI Firewall, BlastRadius, SYNOVO AI or Offline AI capability is represented as operational, available, production-ready or performance-guaranteed. No certification, security rating or regulatory status is claimed."],
      ["Information accuracy", "Website content is provided for general information and may contain omissions or change without notice. SYNOVO does not guarantee completeness, accuracy or fitness for a particular purpose. Nothing on the website constitutes security, legal, regulatory or investment advice."],
      ["Intellectual property rights", "SYNOVO and its licensors own or are licensed to use the website design, branding, text, graphics, logos, software, documentation and other materials, subject to applicable intellectual property law. Except for limited personal and non-commercial viewing, no right or license is granted without prior written permission. Third-party names or marks remain the property of their owners."],
      ["Third-party services", "The website currently uses Google Fonts for typography and may use optional SMTP for notifications when configured. The website may link to third-party sites or services that have their own terms and privacy practices. SYNOVO is not responsible for third-party content or services, except where applicable law requires otherwise."],
      ["Availability and security", "SYNOVO aims to operate the website responsibly but does not guarantee uninterrupted or error-free availability. Security controls are subject to hosting configuration and may be affected by events outside SYNOVO's control. No system can be guaranteed to be completely secure."],
      ["Liability limitations", "To the maximum extent permitted by applicable Indian law, SYNOVO and its personnel will not be liable for indirect, incidental, special, consequential or punitive losses, lost profits, lost data or business interruption arising from website use or inability to use it. Nothing in these terms excludes liability that cannot legally be excluded, including fraud or wilful misconduct. The final direct-liability cap must be approved by legal counsel and replaced with [LIABILITY CAP] before publication."],
      ["Indemnity", "To the extent permitted by law, you agree to indemnify SYNOVO against third-party claims arising from your unlawful use, breach of these terms or submission of unauthorized content. The final indemnity wording requires legal review."],
      ["Suspension and termination", "SYNOVO may restrict or terminate website access for security, misuse, legal compliance or operational reasons. Termination does not affect provisions that should reasonably survive, including intellectual property, disclaimers, liability limits and dispute terms."],
      ["Governing law and disputes", `These terms are intended to be governed by the laws of India. The final governing law, courts, dispute resolution method and venue must be confirmed by the founder and Indian legal adviser. Proposed placeholder: courts at ${placeholder("CITY AND STATE")}, India.`],
      ["Changes and severability", "SYNOVO may update these terms to reflect actual functionality or legal requirements. If a provision is unenforced or invalid, the remaining provisions continue to apply to the maximum extent permitted by law."],
      ["Contact and grievance", "Before publication, replace [OFFICIAL CONTACT EMAIL], [POSTAL ADDRESS] and [GRIEVANCE OFFICER NAME AND EMAIL] with approved details. Questions or grievances may be sent to [OFFICIAL CONTACT EMAIL]."]
    ]
  },
  "candidate-privacy": {
    title: "Candidate Privacy Notice Draft",
    intro: "Draft for founder and Indian legal review. This notice explains candidate information handling for the SYNOVO careers portal.",
    sections: [
      ["Draft status", "This notice is a draft for founder and appropriate legal review. It describes current website behavior but does not represent verified legal or regulatory compliance."],
      ["Who is responsible", `The candidate data controller or responsible entity is ${placeholder("LEGAL ENTITY NAME")}. Confirm the legal entity, registered office, official contact email and grievance officer before publication.`],
      ["Candidate information collected", "The careers portal may collect full name, email address, phone number, organization or educational institution, degree, graduation year, experience, skills, LinkedIn and portfolio URLs, availability, cover letter, privacy consent, selected role and resume file. Application reference and status information are generated by the system."],
      ["Purpose of processing", "SYNOVO uses candidate information to review applications, assess suitability, manage recruitment workflow, communicate with candidates, schedule interviews, maintain application status, prevent misuse, maintain audit records and meet legal obligations."],
      ["Resume storage and access", "Application records are stored in SQLite. Resume files are stored in the configured local resume directory and are not publicly accessible. Administrative download requires an authenticated admin session. Resume files are validated for permitted file type, size and content."],
      ["Data sharing", "Candidate information is accessed by authorized administrators for recruitment purposes. It may be shared with approved service providers supporting hosting, storage or optional email notifications, subject to contractual and access controls. It may be disclosed where required by law or to protect rights and security."],
      ["Retention of 365 days", "Candidate records and resume files are designed for a 365-day retention period. This period is subject to founder approval and may be changed only after approved legal and configuration review. The retention purge process removes eligible database records and resume files. Certain information may be retained longer where law requires or a dispute, claim or security incident reasonably requires it."],
      ["Candidate correction requests", "Candidates may request correction of inaccurate or incomplete information by contacting [OFFICIAL CONTACT EMAIL]. Include your full name, application reference or application email, the field to correct and supporting details. SYNOVO may verify identity and the request before making a change."],
      ["Candidate deletion requests", "Candidates may request deletion of application records and resume files by contacting [OFFICIAL CONTACT EMAIL]. Include your application reference or application email and a clear deletion request. SYNOVO may ask for reasonable verification. Deletion may be restricted where retention is required by law or for a legitimate dispute, security, audit or legal-defense purpose."],
      ["Request procedure and response", "The current website does not provide a public self-service correction or deletion endpoint. Requests must be sent to [OFFICIAL CONTACT EMAIL]. The approved response timeframe, grievance process and escalation route must be confirmed by the founder and legal adviser before publication."],
      ["Security", "The current application uses bcrypt password hashing, server-side sessions, CSRF protection, protected administrative routes, security headers, input validation, rate limits, resume validation and audit logging. HTTPS and storage access controls are hosting responsibilities. These measures reduce risk but cannot guarantee absolute security."],
      ["Candidate rights and grievance", "Subject to applicable Indian law, candidates may seek access, correction or deletion and raise a grievance. The final grievance officer and contact process must be approved. Until then, contact [GRIEVANCE OFFICER NAME AND EMAIL] or [OFFICIAL CONTACT EMAIL]. A complaint may also be directed to the competent Indian authority when applicable."],
      ["Automated decisions", "The current website does not use automated decision-making or AI-based candidate scoring. Candidate status and interview decisions are managed by authorized administrators."],
      ["International processing", "Candidate information may be processed outside India if the approved hosting or email provider uses infrastructure outside India. The final notice must identify actual providers and transfer safeguards."],
      ["Product disclaimers", "SYNOVO AI Firewall, SYNOVO BlastRadius and other upcoming AI products are under development. Recruitment for these products does not imply that any product is operational or available."],
      ["Founder and legal review", "Before publication, confirm the legal entity, official contact details, grievance officer, lawful processing basis, 365-day retention approval, deletion and correction workflow, processors, hosting locations, jurisdiction and any applicable regional rights."]
    ]
  }
};

export default function Legal() {
  const { pathname } = useLocation();
  const document = pathname.replace("/", "");
  const content = documents[document] || documents.privacy;

  return (
    <main className="pt-20">
      <section className="mx-auto max-w-4xl px-6 py-24">
        <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 px-5 py-4 text-sm text-amber-200">
          Draft — founder and appropriate Indian legal review required before public use.
        </div>
        <p className="mt-8 text-sm uppercase tracking-[0.18em] text-blue-400">SYNOVO legal draft</p>
        <h1 className="mt-4 text-4xl font-bold md:text-6xl">{content.title}</h1>
        <p className="mt-6 text-xl leading-8 text-gray-400">{content.intro}</p>
        <p className="mt-4 text-sm text-gray-500">Effective date: [APPROVED EFFECTIVE DATE] · Version: [DRAFT VERSION]</p>
        <div className="mt-12 space-y-10 text-gray-400 leading-8">
          {content.sections.map(([title, text]) => (
            <section key={title}>
              <h2 className="text-2xl font-bold text-white">{title}</h2>
              <p className="mt-3">{text}</p>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
