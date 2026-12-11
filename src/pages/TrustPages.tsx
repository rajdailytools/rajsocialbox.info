import { Check, Copy, ExternalLink, Mail, Send, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../content/siteConfig';

function TrustLayout({
  title,
  kicker,
  description,
  canonicalPath,
  breadcrumbLabel,
  children,
}: {
  title: string;
  kicker: string;
  description: string;
  canonicalPath: string;
  breadcrumbLabel: string;
  children: React.ReactNode;
}) {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: breadcrumbLabel,
        item: `${SITE_CONFIG.url}${canonicalPath}`,
      },
    ],
  };

  return (
    <>
      <SeoHead
        title={`${title} – ${SITE_CONFIG.name}`}
        description={description}
        canonicalPath={canonicalPath}
        jsonLd={breadcrumbJsonLd}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: breadcrumbLabel }]} />

        <article className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-10 rsb-card-shadow">
          <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#EC4899] mb-2">
            {kicker}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1038] dark:text-white">
            {title}
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-slate-500 dark:text-purple-200/70">
            <span>Owner / Founder: {SITE_CONFIG.founder}</span>
            <span aria-hidden="true"> · </span>
            <span>Parent Brand: {SITE_CONFIG.parentBrand}</span>
            <span aria-hidden="true"> · </span>
            <span className="tabular-nums">Updated {SITE_CONFIG.siteLastModified}</span>
          </p>

          <div className="mt-8 pt-6 border-t border-purple-100 dark:border-purple-800/50 space-y-6 text-base leading-relaxed text-slate-600 dark:text-purple-100/85">
            {children}
          </div>
        </article>
      </div>
    </>
  );
}

export function AboutPage() {
  return (
    <TrustLayout
      title="About Us"
      kicker="RAJTOOLBOX NETWORK"
      description="Learn about RajSocialBox.info, founded by Raj Singh Sengar under the RajToolBox Network to teach social media tool workflows clearly and honestly."
      canonicalPath="/about"
      breadcrumbLabel="About Us"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">
          Our Educational Mission
        </h2>
        <p>
          <strong>{SITE_CONFIG.name}</strong> is the dedicated social media tutorials and
          educational publishing website of the <strong>{SITE_CONFIG.parentBrand}</strong>,
          founded and operated by <strong>{SITE_CONFIG.founder}</strong>.
        </p>
        <p>
          Our tagline — <em>“{SITE_CONFIG.tagline}”</em> — reflects a straightforward goal:
          helping creators, marketers, students, and small business owners understand how to use
          practical social media tools step by step without jargon or misleading promises.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">
          Tutorials Here, Tools on RajSocialBox.online
        </h2>
        <p>
          We intentionally separate education from interactive utilities. All working social media
          tools live on our companion website,{' '}
          <a
            href="https://rajsocialbox.online/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#6D28D9] dark:text-[#22D3EE] hover:underline inline-flex items-center gap-1"
          >
            <span>RajSocialBox.online</span>
            <ExternalLink size={14} />
          </a>
          , while <strong>RajSocialBox.info</strong> is reserved exclusively for written
          walkthroughs, structured examples, screenshots, and practical content creation guides.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">
          Editorial Integrity &amp; Accuracy
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            Every published tutorial is personally prepared and reviewed by{' '}
            <strong>{SITE_CONFIG.founder}</strong>.
          </li>
          <li>
            We keep upcoming articles in Draft status until genuine instructions, examples, and
            screenshots are ready — we never publish empty or invented guides.
          </li>
          <li>
            We never claim that browser-based tools can access private social media analytics,
            verify live username availability, or publish posts automatically without authorized
            platform integrations.
          </li>
        </ul>
      </section>

      <section className="pt-4 flex flex-wrap items-center gap-3">
        <Link
          to="/tutorials"
          className="rsb-gradient-btn text-white text-sm font-semibold px-6 py-3 rounded-2xl"
        >
          Explore Tutorials
        </Link>
        <Link
          to="/contact"
          className="px-5 py-3 rounded-2xl border border-purple-200 dark:border-purple-700 text-sm font-semibold text-[#1E1038] dark:text-white hover:border-[#6D28D9]"
        >
          Contact Us
        </Link>
      </section>
    </TrustLayout>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Tutorial Suggestion');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[RajSocialBox.info] ${topic} from ${name || 'Visitor'}`;
    const body = `Name: ${name}\nReply Email: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`;
    const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoHref;
    setSubmittedNotice(true);
  };

  return (
    <TrustLayout
      title="Contact Us"
      kicker="GET IN TOUCH"
      description="Reach Raj Singh Sengar and the RajSocialBox.info editorial team for tutorial requests, questions, or corrections."
      canonicalPath="/contact"
      breadcrumbLabel="Contact Us"
    >
      <p>
        Have a question about a social media tutorial, want to suggest a guide for a tool on
        RajSocialBox.online, or spotted something that needs clarification? Reach out directly by
        email.
      </p>

      {/* Direct Email Card */}
      <div className="rounded-2xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-100 dark:border-purple-800/60 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300">
            Official Editorial Email
          </p>
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="inline-flex items-center gap-2 text-base sm:text-lg font-bold text-[#1E1038] dark:text-white hover:text-[#6D28D9] dark:hover:text-[#EC4899]"
          >
            <Mail size={18} className="text-[#EC4899]" />
            <span>{SITE_CONFIG.contactEmail}</span>
          </a>
          <p className="text-xs text-slate-500 dark:text-purple-200/75 flex items-center gap-1.5 pt-1">
            <ShieldCheck size={14} className="text-[#06B6D4]" />
            <span>
              Owner / Founder: {SITE_CONFIG.founder} · {SITE_CONFIG.parentBrand}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#1F143A] border border-purple-200 dark:border-purple-700 text-xs font-semibold text-[#1E1038] dark:text-white hover:border-[#6D28D9] transition-colors whitespace-nowrap cursor-pointer"
        >
          {copied ? <Check size={15} className="text-[#06B6D4]" /> : <Copy size={15} />}
          <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
        </button>
      </div>

      {/* Compose Message Form (opens user's mail client cleanly — no fake backend submission) */}
      <form onSubmit={handleSubmit} className="space-y-4 pt-2">
        <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">
          Compose an Editorial Inquiry
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-[#1E1038] dark:text-white mb-1.5"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-2xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-100 dark:border-purple-800/60 text-sm text-[#1E1038] dark:text-white focus:border-[#6D28D9] dark:focus:border-[#EC4899] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-[#1E1038] dark:text-white mb-1.5"
            >
              Your Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-2xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-100 dark:border-purple-800/60 text-sm text-[#1E1038] dark:text-white focus:border-[#6D28D9] dark:focus:border-[#EC4899] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-topic"
            className="block text-sm font-semibold text-[#1E1038] dark:text-white mb-1.5"
          >
            Topic
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-100 dark:border-purple-800/60 text-sm text-[#1E1038] dark:text-white focus:border-[#6D28D9] dark:focus:border-[#EC4899] focus:outline-none"
          >
            <option value="Tutorial Suggestion">Tutorial Suggestion</option>
            <option value="Editorial Feedback or Correction">Editorial Feedback or Correction</option>
            <option value="General Question">General Question</option>
            <option value="Privacy or Legal Inquiry">Privacy or Legal Inquiry</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-[#1E1038] dark:text-white mb-1.5"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share the tutorial topic or feedback you would like to send..."
            className="w-full px-4 py-3 rounded-2xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-100 dark:border-purple-800/60 text-sm text-[#1E1038] dark:text-white focus:border-[#6D28D9] dark:focus:border-[#EC4899] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="rsb-gradient-btn text-white text-sm font-semibold px-6 py-3 rounded-2xl inline-flex items-center gap-2 cursor-pointer"
          >
            <Send size={15} />
            <span>Open Email Draft</span>
          </button>

          {submittedNotice && (
            <p className="text-xs sm:text-sm text-[#06B6D4] font-medium">
              Your email app has been opened with a pre-filled draft to {SITE_CONFIG.contactEmail}.
            </p>
          )}
        </div>
      </form>
    </TrustLayout>
  );
}

export function PrivacyPolicyPage() {
  return (
    <TrustLayout
      title="Privacy Policy"
      kicker="TRUST & PRIVACY"
      description="Privacy Policy for RajSocialBox.info, an educational tutorial website operated by RajToolBox Network."
      canonicalPath="/privacy-policy"
      breadcrumbLabel="Privacy Policy"
    >
      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">1. Overview</h2>
        <p>
          <strong>{SITE_CONFIG.name}</strong> (operated by {SITE_CONFIG.founder} under the{' '}
          {SITE_CONFIG.parentBrand}) is an educational tutorial website. We do not require visitor
          registration, user accounts, or social media logins to read guides on this website.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">
          2. Browser Storage Preferences
        </h2>
        <p>
          To improve your reading experience, {SITE_CONFIG.name} stores only two optional
          preferences locally in your browser via <code className="font-mono text-sm">localStorage</code>:
          your chosen display theme (Light or Dark mode) and any tutorial cards you choose to
          bookmark. This data remains strictly on your device and is not transmitted to our servers.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">
          3. Direct Email Correspondence
        </h2>
        <p>
          If you voluntarily contact us at{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="font-semibold text-[#6D28D9] dark:text-[#22D3EE] hover:underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          , we use your email address solely to respond to your inquiry or tutorial feedback. We do
          not sell or rent email addresses to third parties.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">4. External Links</h2>
        <p>
          Our tutorials link to our companion tools website,{' '}
          <a
            href="https://rajsocialbox.online/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#6D28D9] dark:text-[#22D3EE] hover:underline"
          >
            RajSocialBox.online
          </a>
          , and may reference official documentation from third-party social media platforms. Those
          websites maintain their own privacy policies.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">
          5. Updates &amp; Contact
        </h2>
        <p>
          We may revise this Privacy Policy as the website evolves. Questions can be sent to{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="font-semibold text-[#6D28D9] dark:text-[#22D3EE] hover:underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>
      </section>
    </TrustLayout>
  );
}

export function TermsPage() {
  return (
    <TrustLayout
      title="Terms and Conditions"
      kicker="WEBSITE TERMS"
      description="Terms and Conditions for accessing educational tutorials and content creation guides on RajSocialBox.info."
      canonicalPath="/terms-and-conditions"
      breadcrumbLabel="Terms and Conditions"
    >
      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">
          1. Educational Use Only
        </h2>
        <p>
          All articles, walkthroughs, tables, and guides published on{' '}
          <strong>{SITE_CONFIG.name}</strong> are provided for informational and educational
          purposes only. By using this website, you agree to review and apply any workflow tips in
          accordance with the official terms of each social media platform you use.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">
          2. Intellectual Property
        </h2>
        <p>
          Original tutorial text, structured guides, and editorial visuals created for{' '}
          {SITE_CONFIG.name} belong to {SITE_CONFIG.founder} and the {SITE_CONFIG.parentBrand},
          unless otherwise credited. You may share links to our pages freely, but you may not
          republish full tutorials verbatim without prior written permission.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">
          3. No Guaranteed Outcomes
        </h2>
        <p>
          Social media algorithms, interface layouts, and reach dynamics change frequently. While we
          strive to keep tutorials accurate and current, we do not guarantee specific follower
          counts, views, or engagement outcomes.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">
          4. Companion &amp; External Websites
        </h2>
        <p>
          Interactive social media tools referenced in our guides are hosted on{' '}
          <a
            href="https://rajsocialbox.online/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#6D28D9] dark:text-[#22D3EE] hover:underline"
          >
            RajSocialBox.online
          </a>{' '}
          and are governed by that website’s own terms.
        </p>
      </section>
    </TrustLayout>
  );
}

export function DisclaimerPage() {
  return (
    <TrustLayout
      title="Disclaimer"
      kicker="IMPORTANT NOTICE"
      description="Educational disclaimer regarding social media tools, third-party trademarks, and platform accuracy on RajSocialBox.info."
      canonicalPath="/disclaimer"
      breadcrumbLabel="Disclaimer"
    >
      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">
          1. Independent Educational Resource
        </h2>
        <p>
          <strong>{SITE_CONFIG.name}</strong> is an independent educational website owned by{' '}
          <strong>{SITE_CONFIG.founder}</strong> under the <strong>{SITE_CONFIG.parentBrand}</strong>.
          We are not affiliated with, endorsed by, or officially connected to Instagram, Meta,
          Facebook, YouTube, Google, or any other third-party social media platform mentioned in
          our educational content. All product names, logos, and trademarks belong to their
          respective owners.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">
          2. Tool Capabilities &amp; Data Accuracy
        </h2>
        <p>
          Tutorials published on {SITE_CONFIG.name} explain how to use browser-based content
          planning and copy utilities responsibly. Unless explicitly backed by an official
          authorized platform API, tools referenced in our tutorials do not access private account
          analytics, verify real-time username availability, publish posts on your behalf, or fetch
          live private account metrics.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">
          3. Editorial Updates
        </h2>
        <p>
          Platform rules and interfaces evolve over time. If you notice an outdated step in any
          published tutorial, please email{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="font-semibold text-[#6D28D9] dark:text-[#22D3EE] hover:underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>{' '}
          so we can review and update the guide.
        </p>
      </section>
    </TrustLayout>
  );
}
