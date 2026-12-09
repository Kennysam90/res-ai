import Page, { PageHero } from '../components/Layout'
import { A, Blocks, Cta } from '../components/ui'
import IMAGES_JSON from '../data/images.json'
import { SITE, NAV, ADDRESS } from '../data/site'
import { PRODUCTS } from '../data/products'
import { SERVICES } from '../data/services'
import { LABS } from '../data/labs'
import { PROJECTS } from '../data/projects'
import { POSTS } from '../data/posts'
import { DOCS } from '../data/docs'
import { breadcrumbs, webPage } from '../seo/schema'
import type { Block, ImageMeta, LinkItem } from '../types'

const IMAGES = IMAGES_JSON as Record<string, ImageMeta>
const UPDATED = '9 December 2026'

/* ------------------------------------------------------------ Legal pages */

function Legal({ path, title, kicker, intro, description, body }: { path: string; title: string; kicker: string; intro: string; description: string; body: Block[] }) {
  return (
    <Page className="legal-page" seo={{ title: `${title} | Resbrotherx`, description, path, jsonLd: [webPage({ path, name: title, description }), breadcrumbs([{ name: title, path }])] }}>
      <PageHero kicker={kicker} title={title} text={intro} crumbs={[{ name: title, path }]} />
      <section className="rbx-section is-tight">
        <div className="custom-container">
          <div className="rbx-narrow" data-reveal>
            <p className="rbx-meta">Last updated {UPDATED}</p>
            <Blocks blocks={body} />
          </div>
        </div>
      </section>
    </Page>
  )
}

export const Privacy = () => (
  <Legal
    path="/privacy"
    title="Privacy Policy"
    kicker="Legal"
    intro="How Resbrotherx collects, uses and protects personal data, under the Nigeria Data Protection Act 2023."
    description="The Resbrotherx privacy policy: what personal data we collect, why, our lawful basis, how long we keep it, your rights under the Nigeria Data Protection Act 2023 (NDPA) and how to complain to the NDPC."
    body={[
      { h2: 'The short version' },
      { ul: [
        'This website sets no cookies and runs no advertising or analytics trackers.',
        'We collect only what we need: what you send us, and what is needed to take a payment and serve you.',
        'We never see, receive or store your full card number, CVV or PIN. Card payments happen on our payment providers\' PCI-DSS Level 1 checkout - see [payment security](/payment-security).',
        'We do not sell personal data.',
        'You have rights under the Nigeria Data Protection Act 2023, and you can complain to the Nigeria Data Protection Commission.',
      ] },
      { h2: 'Who we are (the data controller)' },
      { p: `The data controller is ${SITE.legalName} ("Resbrotherx", "we"), a business name registered with the ${SITE.registration.body} under number ${SITE.registration.number}, at ${ADDRESS}. This policy covers www.resbrotherx.com and payments made to Resbrotherx. Our products, [Apsuni](https://apsuni.com) and [Adorė](https://xn--ador-yva.com), are run by us too and also have their own privacy policies.` },
      { p: `Data protection contact: [${SITE.email}](mailto:${SITE.email}) (subject line "Data protection"), ${SITE.phone}, or by post to the address above.` },
      { h2: 'The law we follow' },
      { p: 'We process personal data in line with the **Nigeria Data Protection Act 2023 (NDPA)**, the **Nigeria Data Protection Regulation 2019 (NDPR)** where it still applies, and the guidance and directives of the **Nigeria Data Protection Commission (NDPC)**. Where we serve people in other countries, we also respect the data protection law that protects them.' },
      { h2: 'What we collect, why, and our lawful basis' },
      { table: {
        head: ['Data', 'Why we use it', 'Lawful basis (NDPA s.25)'],
        rows: [
          ['Name, email, phone and what you write when you contact us', 'To reply to you, prepare a quote and deliver a project', 'Steps before a contract, and the contract'],
          ['Name, email, amount, payment reference, payment method, card brand and last 4 digits, bank name', 'To take and confirm your payment, send your receipt, handle refunds and prevent fraud', 'Contract, and legal obligation (tax and accounting records)'],
          ['Email address for updates', 'To send our newsletter or product updates you asked for', 'Consent - you can withdraw it at any time'],
          ['Technical logs (IP address, page, time, browser)', 'To run the site and keep it secure', 'Legitimate interest in a working, secure service'],
        ],
      } },
      { p: 'We never receive or store your full card number, card expiry date, CVV/CVC, card PIN or online-banking password. Those are entered only on the payment provider\'s secure checkout.' },
      { h2: 'What this website stores on your device' },
      { p: 'One thing: your choice of interface sound (on or off) is saved in your browser\'s local storage so that it is remembered on your next visit. It is not sent to us and it does not identify you. See the [cookie policy](/cookies).' },
      { h2: 'Contact and subscribe forms' },
      { p: 'The contact and subscribe forms on this site do not send anything to our servers. They open your own email app with a message you can read and edit before sending. If you send it, we receive your email address, your name if you gave it, and what you wrote.' },
      { h2: 'Who we share it with' },
      { p: 'We share personal data only with service providers who need it to do work for us, under contracts that require them to protect it, or where the law requires us to:' },
      { ul: [
        '**Payment providers** - Flutterwave and Paystack (licensed payment service providers, PCI-DSS Level 1 certified) to process payments, and your bank or card issuer through them.',
        '**Hosting and delivery** - our servers and Cloudflare, which delivers this website and protects it from attacks.',
        '**Email** - our email provider, to send and receive messages.',
        '**Authorities** - regulators, law enforcement or courts, when Nigerian law requires it.',
      ] },
      { h2: 'Transfers outside Nigeria' },
      { p: 'Some of our providers (for example Cloudflare and our email and hosting providers) may process data on servers outside Nigeria. When personal data leaves Nigeria we rely on the transfer grounds in sections 41 to 43 of the NDPA: an adequate level of protection in the receiving country, binding contractual safeguards with the provider, or, where needed, your consent or the need to perform our contract with you.' },
      { h2: 'How long we keep it' },
      { ul: [
        'Messages and project files: for as long as we are working with you, then up to 3 years so we can support you, unless you ask us to delete them sooner.',
        'Payment and invoice records: for the period Nigerian tax and accounting law requires (currently 6 years).',
        'Newsletter subscriptions: until you unsubscribe.',
        'Server logs: up to 90 days, unless needed to investigate an attack.',
      ] },
      { h2: 'How we protect it' },
      { p: 'Data in transit is encrypted with HTTPS (TLS). Access to customer and payment records is limited to authorised staff who need it. Payment results are confirmed server-to-server with the provider and signed webhooks. If a personal data breach is likely to put your rights at risk, we will notify the NDPC within 72 hours and tell you without undue delay, as the NDPA requires.' },
      { h2: 'Your rights under the NDPA' },
      { p: 'You have the right to:' },
      { ul: [
        'be told how your data is used (this policy);',
        'get a copy of the personal data we hold about you;',
        'have inaccurate data corrected;',
        'have your data deleted, where we no longer need to keep it;',
        'restrict or object to how we use it, including for direct marketing;',
        'receive your data in a common, machine-readable format (data portability);',
        'withdraw consent at any time, without affecting what was done before;',
        'not be subject to a decision based only on automated processing that significantly affects you.',
      ] },
      { p: `To use any of these rights, write to [${SITE.email}](mailto:${SITE.email}). We may ask you to confirm who you are. We reply within 30 days, free of charge.` },
      { h2: 'Complaints' },
      { p: 'If you are unhappy with how we handle your data, please tell us first so we can put it right. You can also complain to the **Nigeria Data Protection Commission (NDPC)** at [ndpc.gov.ng](https://ndpc.gov.ng).' },
      { h2: 'Children' },
      { p: 'Our services are for adults and businesses. We do not knowingly collect personal data from anyone under 18 without the consent of a parent or guardian.' },
      { h2: 'Changes' },
      { p: 'If this policy changes, the new version will be published on this page with a new date.' },
    ]}
  />
)

export const Terms = () => (
  <Legal
    path="/terms"
    title="Terms of Use"
    kicker="Legal"
    intro="The terms for using this website."
    description="Terms of use for resbrotherx.com: how you may use the site and its content, our trademarks, links to our products and limits of liability."
    body={[
      { h2: 'About these terms' },
      { p: `These terms cover your use of www.resbrotherx.com, the website of ${SITE.legalName} ("Resbrotherx"). By using the site you agree to them. Our products, [Apsuni](https://apsuni.com) and [Adorė](https://xn--ador-yva.com), have their own terms, which apply when you use those products.` },
      { h2: 'Using the content' },
      { ul: [
        'You may read, link to, quote and summarise the pages of this site, with a link back to the page.',
        'Search engines and AI assistants may crawl and index the site.',
        'You may not present our content as your own, or use it in a way that suggests we endorse you.',
      ] },
      { h2: 'Names and logos' },
      { p: 'Resbrotherx, Apsuni and Adorė, and their logos, are our names and marks. You may use them to refer to us or our products. The [press page](/press) explains how.' },
      { h2: 'Photographs' },
      { p: 'Some photographs on this site come from Wikimedia Commons and remain under their own licences. Each is credited on the [image credits](/credits) page. Other brand and product names mentioned on this site, such as Arduino, Raspberry Pi and Blender, belong to their owners and are used only to describe the tools we work with.' },
      { h2: 'Accuracy' },
      { p: 'We work to keep this site accurate and up to date. Prices and plan details for our products are a snapshot, and each product\'s own site is the source of truth. Articles and guides are general information, not professional advice for your particular situation.' },
      { h2: 'Who we are' },
      { p: `${SITE.legalName} is a business name registered in Nigeria with the ${SITE.registration.body}, number ${SITE.registration.number}, at ${ADDRESS}. Email [${SITE.email}](mailto:${SITE.email}), phone ${SITE.phone}.` },
      { h2: 'Paying Resbrotherx' },
      { p: `Payments to ${SITE.legalName} are made in Nigerian naira through licensed payment providers, Flutterwave and Paystack. Card details are entered only on the provider's PCI-DSS Level 1 hosted checkout and never reach our systems - see [payment security](/payment-security). How to pay, what we charge for and how refunds work are set out in our [payments and refund policy](/refunds).` },
      { h2: 'Your personal data' },
      { p: 'We handle personal data in line with the Nigeria Data Protection Act 2023 and the NDPR. Our [privacy policy](/privacy) explains what we collect and your rights.' },
      { h2: 'Liability' },
      { p: 'This website is provided as it is. To the extent the law allows, Resbrotherx is not liable for loss arising from your use of the site or from relying on its content.' },
      { h2: 'Governing law and jurisdiction' },
      { p: 'These terms, and any dispute about them or about this website, are governed by the laws of the Federal Republic of Nigeria. The courts of Enugu State, Nigeria, have jurisdiction, without taking away any right you have to bring a claim where you live.' },
      { p: 'Nothing in these terms limits the rights you have as a consumer under the Federal Competition and Consumer Protection Act 2018 or the Nigeria Data Protection Act 2023.' },
      { h2: 'Complaints and disputes' },
      { p: `Please write to [${SITE.email}](mailto:${SITE.email}) first - we reply within 3 working days and try to settle every complaint directly. If we cannot agree, either side may refer the dispute to mediation in Enugu before going to court. You may also contact the Federal Competition and Consumer Protection Commission (FCCPC).` },
      { h2: 'Contact' },
      { p: `Questions about these terms can be sent to [${SITE.email}](mailto:${SITE.email}).` },
    ]}
  />
)

export const Cookies = () => (
  <Legal
    path="/cookies"
    title="Cookie Policy"
    kicker="Legal"
    intro="This website does not use cookies."
    description="The resbrotherx.com cookie policy: the site sets no cookies. It saves one preference, interface sound on or off, in your browser's local storage."
    body={[
      { h2: 'No cookies' },
      { p: 'www.resbrotherx.com does not set cookies. There are no advertising cookies, no analytics cookies and no third-party trackers on this site, so there is no cookie banner to accept.' },
      { h2: 'One saved preference' },
      { table: {
        head: ['Name', 'Where', 'Purpose', 'How long'],
        rows: [['`rbx-sound`', 'Local storage in your browser', 'Remembers whether you turned interface sounds on or off', 'Until you clear it']],
      } },
      { p: 'This value stays in your browser. It is never sent to our servers and it does not identify you.' },
      { h2: 'Our delivery network' },
      { p: 'The site is delivered through Cloudflare. Cloudflare may set a strictly necessary security cookie when it needs to check that a visitor is not an automated attack. This is used only for security.' },
      { h2: 'Our products' },
      { p: 'Apsuni and Adorė are separate websites with accounts and payments, and they use cookies or similar storage for sign-in. See each product\'s own policy.' },
      { h2: 'More' },
      { p: 'See the [privacy policy](/privacy) for everything else this site does and does not collect.' },
    ]}
  />
)

export const Refunds = () => (
  <Legal
    path="/refunds"
    title="Payments & Refund Policy"
    kicker="Legal"
    intro="What you pay Resbrotherx for, how payment works and how to get your money back."
    description="How payments to Resbrotherx Technologies work: what we charge for, prices in Nigerian naira, secure card payments, and how to request a refund."
    body={[
      { h2: 'Who you are paying' },
      { p: `Payments are made to ${SITE.legalName}, a business name registered with the ${SITE.registration.body}, at ${ADDRESS}. The name RESBROTHERX may appear on your bank or card statement.` },
      { h2: 'What we charge for' },
      { ul: [
        '**Software and design projects.** Websites, web apps, mobile apps, SaaS platforms, AI features, 3D and animation work and robotics prototypes, as described on our [services](/services) pages. Every project is priced in a written quote before you pay anything.',
        '**Plans on our products.** Plans for [Apsuni](/products/apsuni) and our other products are listed with their prices on each product\'s own pricing page. You see the price, in naira, before you pay.',
        '**Credits.** Credits (credit tokens) are bought from Resbrotherx and spent inside our own apps: in [Apsuni](/products/apsuni) for its AI tools and builds, and in [Adorė](/products/adore) for its AI features such as virtual try-on and fit. The price in naira is shown before you pay, and the credits are added to your account as soon as the payment is confirmed. Credits can only be used in our apps and have no cash value elsewhere.',
      ] },
      { h2: 'How payment works' },
      { ul: [
        'Prices are in Nigerian naira (₦) unless a quote says otherwise.',
        'You can pay by card, bank transfer or USSD through our payment providers, Flutterwave and Paystack. Card details are entered only on the provider\'s PCI-DSS Level 1 hosted checkout and never reach our servers - see [payment security](/payment-security).',
        'For projects, we usually ask for a deposit before work starts and the balance at agreed milestones. The quote sets out the amounts and dates.',
        'You receive a receipt by email for every successful payment.',
      ] },
      { h2: 'Refunds' },
      { ul: [
        '**Charged twice or charged for a failed payment.** We refund the extra or failed charge in full.',
        '**Product plans.** If a plan does not work as described, write to us within 7 days of payment and we will fix it or refund you.',
        '**Credits.** If you paid but the credits did not arrive, we add them or refund you in full. Credits bought by mistake and not yet used can be refunded if you write to us within 7 days of payment.',
        '**Projects not yet started.** If you cancel before work starts, we refund your deposit in full.',
        '**Projects in progress.** If you cancel after work starts, we refund what you paid for work that has not been done. Work already delivered is not refunded.',
        '**Delivered work.** If what we deliver does not match the agreed quote, tell us within 14 days of delivery and we will correct it. If we cannot, we will agree a partial or full refund with you.',
      ] },
      { h2: 'How to ask for a refund' },
      { ol: [
        `Write to [${SITE.email}](mailto:${SITE.email}) or call ${SITE.phone}.`,
        'Include your name, the email used to pay, the amount, the date and the payment reference from your receipt.',
        'We reply within 3 working days. An approved refund goes back to the card or account you paid with, normally within 5 to 10 working days, depending on your bank.',
      ] },
      { h2: 'Disputes and chargebacks' },
      { p: 'Please contact us before raising a dispute with your bank, so we can resolve the problem quickly. If you do raise one, we respond to it through our payment provider with the records of the payment and the work delivered.' },
      { h2: 'Jurisdiction and your consumer rights' },
      { p: `This policy is governed by the laws of the Federal Republic of Nigeria, and the courts of Enugu State, Nigeria, have jurisdiction. It does not take away any right you have under the Federal Competition and Consumer Protection Act 2018; if you are not satisfied with how we handle a complaint you can contact the Federal Competition and Consumer Protection Commission (FCCPC). Personal data in payment and refund records is handled under the Nigeria Data Protection Act 2023, as set out in our [privacy policy](/privacy).` },
      { p: `Merchant: ${SITE.legalName}, ${SITE.registration.number}, ${ADDRESS}. ${SITE.phone}, [${SITE.email}](mailto:${SITE.email}).` },
    ]}
  />
)

export const PaymentSecurity = () => (
  <Legal
    path="/payment-security"
    title="Payment Security & PCI-DSS"
    kicker="Legal"
    intro="Resbrotherx never captures, stores or transmits card details. Every card payment is made on a PCI-DSS Level 1 certified hosted checkout."
    description="How Resbrotherx takes payments: card details are entered only on the PCI-DSS Level 1 hosted checkouts of Flutterwave and Paystack and never touch Resbrotherx systems. Our PCI-DSS scope (SAQ A), payment flow and API integration."
    body={[
      { h2: 'Our statement' },
      { p: `${SITE.legalName} (${SITE.registration.number}) does **not** capture, process, store or transmit cardholder data. Card numbers, expiry dates, CVV/CVC codes and card PINs are never entered on, sent to, or kept on any Resbrotherx website, server, database or log. All card transactions are routed through the hosted checkouts of our payment providers, **Flutterwave** and **Paystack**, both PCI-DSS Level 1 certified service providers.` },
      { h2: 'One checkout for all our products' },
      { p: 'Resbrotherx Technologies is the parent company of [Apsuni](/products/apsuni) and [Adorė](/products/adore). Instead of connecting a payment provider separately inside every app we build, payments for our apps go through one internal Resbrotherx checkout (payment.resbrotherx.com). Customers buy credits (credit tokens) or plans from us there and spend them inside our apps - in Apsuni for its AI tools and builds, and in Adorė for AI features such as virtual try-on and fit. This checkout is used only for Resbrotherx\'s own products.' },
      { ul: [
        '**One secure integration** - card payments are connected to Flutterwave and Paystack in one place, reviewed and maintained once, instead of in every app.',
        '**One record of every payment** - each payment shows which product and which customer it came from, so we can reconcile, report and keep accurate tax and accounting records.',
        '**Faster support and refunds** - our support team finds any customer\'s payment, receipt or credits in one place, and refunds go back through the same provider to the original card or account.',
        '**Fraud and dispute checks** - every payment is confirmed server-to-server with the provider before credits are added, and chargebacks are answered with full records.',
        '**Staff access control** - only Resbrotherx staff can sign in, each with their own named account; two-step sign-in (authenticator app or passkey) is supported.',
      ] },
      { h2: 'How a payment works' },
      { ol: [
        'You choose what to pay for on our website or product. Our server creates the payment with the provider\'s API (amount, currency, reference, your email) - no card data.',
        '**Flutterwave:** you are sent to Flutterwave\'s hosted payment page (Flutterwave Standard) on Flutterwave\'s own domain. **Paystack:** Paystack\'s secure payment form (Paystack Popup / InlineJS) opens, served from Paystack\'s own servers.',
        'You enter your card, bank or USSD details on that provider page. The provider handles 3-D Secure / OTP checks with your bank.',
        'The provider returns you to us with a reference only. Our server confirms the result directly with the provider\'s verify API and its signed webhook before anything is delivered.',
      ] },
      { h2: 'What we receive - and what we never do' },
      { table: {
        head: ['We receive from the provider', 'We never receive or store'],
        rows: [
          ['Payment reference and status', 'Full card number (PAN)'],
          ['Amount, currency, date', 'Card expiry date'],
          ['Card brand and last 4 digits, issuing bank, payment channel (for receipts and refunds)', 'CVV / CVC security code'],
          ['Your name and email (to send the receipt)', 'Card PIN, OTP or online-banking password'],
        ],
      } },
      { h2: 'Our PCI-DSS scope' },
      { p: 'Because all cardholder data functions are fully outsourced to PCI-DSS validated third-party service providers and our pages never handle card data, our merchant scope is that of the **PCI-DSS Self-Assessment Questionnaire A (SAQ A)** for card-not-present merchants. We can complete and sign the SAQ A Attestation of Compliance for our payment partners on request.' },
      { h2: 'How we protect payments' },
      { ul: [
        'All our sites and APIs are served only over HTTPS (TLS 1.2 or newer).',
        'Provider secret keys are kept only on our servers, in protected configuration - never in web pages or apps.',
        'Webhooks are accepted only with a valid provider signature, and every payment is re-verified server-side before it is marked paid.',
        'Access to payment records is limited to authorised staff.',
        'Refunds go back through the same provider to the original card or account.',
      ] },
      { h2: 'Integration documentation' },
      { p: 'Our integration follows the providers\' hosted-checkout documentation: [Flutterwave developer documentation](https://developer.flutterwave.com/docs) (Flutterwave Standard - hosted payment link) and [Paystack documentation](https://paystack.com/docs/payments/accept-payments/) (Paystack Popup / InlineJS). Payment partners can request our technical integration summary or the signed SAQ A from us.' },
      { h2: 'Contact' },
      { p: `Payment or security questions, and reports of a security issue: [${SITE.email}](mailto:${SITE.email}), ${SITE.phone}. ${SITE.legalName}, ${ADDRESS}. See also our [payments and refund policy](/refunds) and [privacy policy](/privacy).` },
    ]}
  />
)

/* ---------------------------------------------------------------- Credits */

export function Credits() {
  const path = '/credits'
  const description = 'Credits and licences for the photographs used on resbrotherx.com, most of them from Wikimedia Commons, with links to each author and licence.'
  const credited = Object.entries(IMAGES).filter(([, im]) => im.credit)
  return (
    <Page className="credits-page" seo={{ title: 'Image Credits | Resbrotherx', description, path, jsonLd: [webPage({ path, name: 'Image credits', description }), breadcrumbs([{ name: 'Image credits', path }])] }}>
      <PageHero kicker="Credits" title="Image credits" text="Photographs on this site that are not our own, with their authors and licences. Thank you to everyone who shares their work openly." crumbs={[{ name: 'Image credits', path }]} />
      <section className="rbx-section is-tight">
        <div className="custom-container">
          <div className="rbx-prose rbx-narrow">
            <p>The photographs listed here come from <A href="https://commons.wikimedia.org">Wikimedia Commons</A>. They have been cropped and resized. Each remains under the licence shown, and images under a ShareAlike licence are offered here under that same licence. Screenshots of Apsuni and Adorė are our own.</p>
          </div>
          <div className="rbx-credits">
            {credited.map(([slug, im]) => (
              <figure key={slug} data-reveal>
                <img src={`/assets/media/${slug}-640.webp`} alt={im.alt} width="640" height={Math.round((640 * im.h) / im.w)} loading="lazy" decoding="async" />
                <figcaption>
                  <strong>{im.alt}</strong>
                  <span>
                    <A href={im.credit!.source}>{im.credit!.title}</A> by {im.credit!.author}.{' '}
                    {im.credit!.licenseUrl ? <A href={im.credit!.licenseUrl}>{im.credit!.license}</A> : im.credit!.license}.
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </Page>
  )
}

/* --------------------------------------------------------------- Site map */

export function SitemapPage() {
  const path = '/sitemap'
  const description = 'Every page on resbrotherx.com in one list: company, products, services, labs, portfolio, documentation, blog articles and legal pages.'
  const groups: { title: string; links: LinkItem[] }[] = [
    { title: 'Company', links: [{ label: 'Home', to: '/' }, ...NAV.company] },
    { title: 'Products', links: [{ label: 'All products', to: '/products' }, ...PRODUCTS.map((p) => ({ label: p.name, to: `/products/${p.slug}` }))] },
    { title: 'Services', links: [{ label: 'All services', to: '/services' }, ...SERVICES.map((s) => ({ label: s.name, to: `/services/${s.slug}` }))] },
    { title: 'Labs', links: [{ label: 'All labs', to: '/labs' }, ...LABS.map((l) => ({ label: l.name, to: `/labs/${l.slug}` })), { label: 'Technologies', to: '/technologies' }] },
    { title: 'Portfolio', links: [{ label: 'Portfolio', to: '/portfolio' }, ...PROJECTS.map((p) => ({ label: p.name, to: `/portfolio/${p.slug}` }))] },
    { title: 'Documentation', links: [{ label: 'Docs home', to: '/docs' }, ...DOCS.map((d) => ({ label: d.navTitle, to: `/docs/${d.slug}` }))] },
    { title: 'Blog', links: [{ label: 'All articles', to: '/blog' }, ...POSTS.map((p) => ({ label: p.title, to: `/blog/${p.slug}` }))] },
    { title: 'More', links: [{ label: 'FAQ', to: '/faq' }, { label: 'Updates & newsletter', to: '/newsletter' }, ...NAV.legal] },
  ]
  return (
    <Page className="sitemap-page" seo={{ title: 'Site Map | Resbrotherx', description, path, jsonLd: [webPage({ path, name: 'Site map', description }), breadcrumbs([{ name: 'Site map', path }])] }}>
      <PageHero kicker="Site map" title="Every page, in one place" text="A full list of what is on resbrotherx.com." crumbs={[{ name: 'Site map', path }]} />
      <section className="rbx-section is-tight">
        <div className="custom-container">
          <div className="rbx-sitemap">
            {groups.map((g) => (
              <div key={g.title} data-reveal>
                <h2 className="rbx-panel-title">{g.title}</h2>
                <ul>{g.links.map((l) => <li key={l.to}><A to={l.to}>{l.label}</A></li>)}</ul>
              </div>
            ))}
            <div data-reveal>
              <h2 className="rbx-panel-title">For machines</h2>
              <ul>
                <li><a href="/sitemap.xml">sitemap.xml</a></li>
                <li><a href="/feed.xml">RSS feed</a></li>
                <li><a href="/feed.json">JSON feed</a></li>
                <li><a href="/llms.txt">llms.txt</a></li>
                <li><a href="/llms-full.txt">llms-full.txt</a></li>
                <li><a href="/robots.txt">robots.txt</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Cta />
    </Page>
  )
}
