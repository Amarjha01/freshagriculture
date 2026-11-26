import SiteShell from "@/components/SiteShell";


const sections = [
  {
    title: "Data Collection",
    content: `We may collect personal information you voluntarily provide, including your name, email address, phone number, postal address, and any details you share through our contact, enquiry, or career forms. We may also collect non-personal technical information such as browser type, device information, IP address, and pages visited, through standard server logs and analytics tools.`,
  },
  {
    title: "Use of Data",
    content: `The information we collect is used to respond to enquiries, provide requested services, improve our website and offerings, send service-related communications, and comply with legal obligations. We do not sell or rent your personal information to third parties.`,
  },
  {
    title: "Cookies",
    content: `Our website uses cookies and similar technologies to enhance your browsing experience, remember preferences, and analyse traffic. You may disable cookies through your browser settings, though some features of the site may not function optimally as a result.`,
  },
  {
    title: "Third-Party Services",
    content: `We may use trusted third-party services (such as analytics providers, hosting providers, and form-submission services) that process limited data on our behalf. These providers are required to handle information in accordance with their respective privacy policies and applicable law.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <SiteShell>
    <main className="min-h-screen bg-white text-[#26352B]">
      {/* Header */}
      <section className="border-b border-[#E7EDE8] bg-[#F6FAF6]">
        <div className="mx-auto max-w-5xl px-6 py-16 md:px-10 md:py-20">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#56845D]">
            FA by Green Biotech
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-[#203D28] md:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#69786C]">
            Your privacy matters to us. This policy explains how we collect,
            use, and safeguard your information when you visit our website
            or engage with our services.
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="mx-auto max-w-5xl px-6 py-14 md:px-10 md:py-20">
        <div className="max-w-3xl">
          <p className="text-[15px] leading-8 text-[#59675D]">
            This Privacy Policy describes how FA by Green Biotech
            (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) collects,
            uses, and safeguards information when you visit our website
            or engage with our services.
          </p>

          <div className="mt-12 space-y-11">
            {sections.map((section, index) => (
              <article key={section.title}>
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-xs font-semibold text-[#82A889]">
                    0{index + 1}
                  </span>
                  <h2 className="text-xl font-semibold text-[#294B32]">
                    {section.title}
                  </h2>
                </div>

                <p className="text-[15px] leading-8 text-[#59675D]">
                  {section.content}
                </p>
              </article>
            ))}

            {/* Contact */}
            <article>
              <div className="mb-4 flex items-center gap-3">
                <span className="text-xs font-semibold text-[#82A889]">
                  05
                </span>
                <h2 className="text-xl font-semibold text-[#294B32]">
                  Contact
                </h2>
              </div>

              <p className="text-[15px] leading-8 text-[#59675D]">
                If you have any questions regarding this Privacy Policy
                or wish to exercise your rights in relation to your
                personal information, please contact us at:
              </p>

              <div className="mt-6 rounded-lg border border-[#E2EBE3] bg-[#F7FAF7] p-6">
                <h3 className="font-semibold text-[#294B32]">
                  FA by Green Biotech
                </h3>

                <address className="mt-3 not-italic text-sm leading-7 text-[#657369]">
                  Kukunoopally, District - Siddipet
                  <br />
                  (Hyderabad region), Telangana, India 
                  <br />
                  Pin code - 502301 
                </address>

                <a
                  href="mailto:info@freshagriculture.in"
                  className="mt-3 inline-block text-sm font-medium text-[#477C50] underline-offset-4 hover:underline"
                >
                  info@freshagriculture.in
                </a>
              </div>
            </article>

            {/* Updates */}
            <article>
              <div className="mb-3 flex items-center gap-3">
                <span className="text-xs font-semibold text-[#82A889]">
                  06
                </span>
                <h2 className="text-xl font-semibold text-[#294B32]">
                  Updates
                </h2>
              </div>

              <p className="text-[15px] leading-8 text-[#59675D]">
                We may update this Privacy Policy from time to time
                to reflect changes in our practices or applicable law.
                Any updates will be posted on this page, and the revised
                policy will take effect upon publication.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
    </SiteShell>
  );
}
