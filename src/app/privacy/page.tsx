import { pageMetadata, getSite } from "@/lib/site";

export async function generateMetadata() {
  return pageMetadata(
    "/privacy",
    "Website Privacy | Hemayet Hossain & Hossain Consulting",
    "Information about website enquiries, introductory call bookings and privacy requests.",
  );
}

export default async function Privacy() {
  const site = await getSite();
  return (
    <main id="main" className="wrap section prose">
      <p className="eyebrow">{site.name.toUpperCase()} · WEBSITE INFORMATION</p>
      <h1 className="page-title">Privacy.</h1>
      <p>Updated 8 November 2026.</p>
      <p>
        This notice covers website enquiries and introductory call bookings for
        Hemayet Hossain and Hossain Consulting at hemayethossain.com and
        hossainconsulting.com. Contact Hemayet about privacy using the email
        address below.
      </p>
      {site.agency && (
        <>
          <h2>Who we are</h2>
          <p>
            Hossain Consulting (ABN 23 732 235 722), Sydney NSW (&ldquo;we&rdquo;,
            &ldquo;us&rdquo;) respects your privacy. We aim to follow the
            Australian Privacy Principles in the Privacy Act 1988 (Cth). We do
            not sell your personal information.
          </p>
          <h2>What we collect and how</h2>
          <ul>
            <li>Contact details you give us: your name, business name, email address, phone number and suburb.</li>
            <li>What you tell us about your enquiry or job, including any photos you choose to upload.</li>
            <li>Messages you send us by email, website chat, web form, phone or text.</li>
            <li>Business contact details that a business has published on its own website, when we contact that business about our services.</li>
            <li>Basic website data such as pages visited and device type, through analytics tools.</li>
          </ul>
          <p>
            We collect this directly from you (forms, chat, email, calls), from
            your business&apos;s own public website, and automatically when you
            use our website. We use it to reply to your enquiry and provide our
            services, to arrange and confirm bookings, to send you information
            you&apos;ve agreed to receive, and to run and improve our business
            and website and meet our legal obligations.
          </p>
          <h2>Marketing and your consent</h2>
          <p>
            We only send marketing messages where we have your consent, either
            because you gave it or because the law allows us to infer it. Every
            marketing email or message says who we are and has a working way to{" "}
            <a href="/unsubscribe">unsubscribe</a>. We act on unsubscribe
            requests within 5 working days.
          </p>
          <h2>Who we share it with</h2>
          <p>
            Only service providers who help us run the business, such as email,
            website, chat, CRM, booking and phone providers. Some are based or
            store data outside Australia (for example in the United States). We
            choose providers that protect personal information, and we share
            only what they need. We do not share your information with anyone
            else unless the law requires it or you agree. We keep information
            only as long as we need it for these purposes or as the law
            requires, then delete or de-identify it.
          </p>
        </>
      )}
      <h2>Enquiries and correspondence</h2>
      <p>
        Email links open your email application. When you send an enquiry,
        Hemayet receives your email address and the information you choose to
        include, such as your name, contact details, business enquiry or role
        opportunity. This information is used to respond, discuss your request
        and handle related correspondence.
      </p>
      <p>
        Share only what is needed for the enquiry. Please do not send passwords,
        card details, access tokens or sensitive customer records. You can make
        an initial enquiry without supplying client CRM data. Without a way to
        contact you or enough context, it may be difficult to respond.
      </p>
      <h2>Introductory call bookings</h2>
      <p>
        Booking links open CalendarBug, an external scheduling service. Review the
        information requested on its booking page before submitting it.
        Information you provide for a booking is used to arrange and prepare
        for the call. A free introductory call is separate from a paid service
        booking.
      </p>
      <p>
        CalendarBug’s
        <a href="https://www.calendarbug.com/privacy"> privacy notice</a>
        {" "}explains its information practices. Any external
        meeting service used for a call has its own information-handling
        arrangements.
      </p>
      <h2>Website analytics</h2>
      <p>We use Google Analytics 4 and Google Tag Manager to understand visits to our websites and blogs. The personal website and portfolio use separate reporting from the agency website and blog. Google may process browser, device, approximate location and page interaction information, and Analytics may use cookies. We do not intentionally send names, email addresses, enquiry contents or URL query strings from these websites to Analytics. Advertising personalisation is disabled in our website configuration.</p>
      <p>You can block analytics through browser controls or Google’s <a href="https://tools.google.com/dlpage/gaoptout">Analytics opt-out browser add-on</a>. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>.</p>
      <h2>Website delivery and external services</h2>
      <p>
        These websites use Vercel for hosting and Cloudflare for domain
        services. Email sent to hemayet@hossainconsulting.com or
        hemayet@hemayethossain.com is routed through Google’s mail service. Introductory bookings use CalendarBug.
      </p>
      <p>
        Visiting a website involves technical connection information, such as
        an IP address and browser request information. Infrastructure providers
        may process this information to deliver and protect the websites.
        Email, scheduling and other external services also handle information
        through their own systems.
      </p>
      <p>
        Links to GitHub, social profiles and other websites take you to external
        services. Their privacy and cookie practices apply when you use them.
        You can manage cookies through your browser settings. This notice does
        not describe every external service’s processing.
      </p>
      {site.agency && (
        <>
          <h2>Free checklist and email updates</h2>
          <p>
            A free enquiry-leak checklist for trade and home-service businesses
            is open at{" "}
            <a href="https://portfolio.hossainconsulting.com/checklist">
              portfolio.hossainconsulting.com/checklist
            </a>
            . The form asks for your first name and email address. You can also
            give a business name and choose what you do. You tick a box agreeing
            to the checklist and related tips before anything is sent. The
            form does not ask for payment or card details.
          </p>
          <p>
            We send the checklist in one email, then a short series you can
            leave with one click. Every email has an unsubscribe link, and we
            act on unsubscribe requests within 5 working days. We use these
            details to send the checklist and the emails you agreed to, and to
            reply to you. We do not sell them.
          </p>
          <p>
            We keep your first name, email address, business name if you gave
            one, and what you do if you chose one. We also keep the time we received
            the request, the date of the consent wording you ticked, the page
            you used, and campaign tags from the link when it had them (such as
            utm_source). We keep subscriber details while you are subscribed and
            for up to 24 months after your last interaction, plus a record that
            you unsubscribed so we do not email you again.
          </p>
          <p>
            An email service sends these messages and stores the details it
            needs to do that. It may process them outside Australia. The
            checklist page links to its own{" "}
            <a href="https://portfolio.hossainconsulting.com/privacy">
              privacy policy
            </a>{" "}
            and{" "}
            <a href="https://portfolio.hossainconsulting.com/terms">terms</a>.
          </p>
          <h2>Payments for our own fees</h2>
          <p>
            Payment processing is not available yet. When it is, you will pay
            Hossain Consulting&apos;s own fees through a payment provider, which
            we will name here first. We do not ask for or store your
            full card details. The selected payment provider may supply transaction references, payment status and limited billing information; the actual provider, fields and retention will be named before payments open. You subscribe to your own tools, such as a CRM, advertising
            account, domain or hosting, in your own name and with your own card,
            and you pay those providers directly.
          </p>
        </>
      )}
      <h2>Overseas processing</h2>
      <p>
        Review CalendarBug’s
        <a href="https://www.calendarbug.com/privacy"> privacy notice</a>
        {" "}before using the booking service. Working with clients across Australia does not mean that information stays in Australia.
      </p>
      <h2>Prospective agency marketing, CRM and workflow services</h2>
      <p>
        Website enquiries do not authorise access to advertising, marketing, CRM, automation accounts or customer data.
        Before any client work is accepted, the scope, necessary access and
        handling of client information must be agreed in writing. Clients own
        their subscriptions, advertising assets, accounts and data, and pay vendors directly. Publishing package information does not activate email/SMS, advertising pixels, AI processing, payments or access to client systems.
      </p>
      <p>
        Client work uses the client’s account, never Hemayet’s personal or test
        accounts. Invite access with only the permissions needed for agreed
        work; do not send passwords, card details or tokens. Access is removed
        after the agreed support period unless further work is agreed.
        Publishing a testimonial or case study requires separate written permission.
      </p>
      <h2>Service-specific information and referral links</h2>
      <p>Before agency work uses personal information, the written scope must identify necessary data fields and purpose, delegated access, processing providers/locations, execution-log redaction, retention/deletion, monitoring responsibilities and access removal. Our agency demonstrations use synthetic data; client work stays in approved client-controlled systems. A proposed service is not evidence that its processing has begun.</p>
      <p>We may recommend external vendors and earn referral commissions. Actual referral relationships are disclosed with the recommendation and agreement; your choice remains independent. An external vendor may use referral attribution or cookies under its own practices. No new referral tracker or client-data sharing is introduced by this catalogue update; actual tracking or processing changes require notice review before activation.</p>
      {!site.agency && <p>Paid agency services, vendor subscriptions and any future agency-fee payment processing belong to Hossain Consulting, separate from recruitment enquiries on this personal site. See the <a href="https://hossainconsulting.com/privacy">agency privacy notice</a> and <a href="https://hossainconsulting.com/services">services catalogue</a> for the relevant current information.</p>}
      <h2>Access, correction, deletion and complaints</h2>
      <p>
        To ask about information you have sent, request access or correction,
        or ask for deletion, email
        <a href={`mailto:${site.email}`}> {site.email}</a>. Identify the correspondence or
        booking concerned and the action you are requesting. Please do not
        include unnecessary sensitive information.
      </p>
      <p>
        We reply to access and correction requests within 30 days.
        Hemayet may ask for enough information to verify that the request
        relates to you. Some records may need to be retained for a legal
        obligation or dispute. If a request cannot be fulfilled, Hemayet will
        explain the reason and discuss available next steps.
      </p>
      <p>
        For a privacy complaint, use the same email address and describe your
        concern and the outcome you seek. Hemayet will review the concern and
        respond within 30 days. You can also consult the
        <a href="https://www.oaic.gov.au/privacy/privacy-complaints"> OAIC’s privacy complaint information</a>
        {" "}about available external complaint options.
      </p>
      <h2>Changes to this notice</h2>
      <p>
        This notice is dated when revised. New forms, payment collection,
        analytics or client-data workflows require a review of the notice and
        relevant collection information before introduction. See also the
        <a href="/legal"> website terms and notices</a>
        {site.agency && <> and our <a href="/terms">Terms and Conditions</a></>}.
      </p>
    </main>
  );
}
