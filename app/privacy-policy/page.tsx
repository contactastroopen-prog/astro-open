export const metadata = {
  title: "Privacy Policy | Astro Open",
  description:
    "Learn how Astro Open collects, uses and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-gradient-to-b from-white via-white to-amber-50">
      <section className="mx-auto max-w-5xl px-6 py-20">

        {/* Hero */}

        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-600">
            LEGAL
          </p>

          <h1 className="mt-4 font-serif text-5xl font-bold text-slate-900">
            Privacy Policy
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            At Astro Open, your trust is our greatest responsibility. This
            Privacy Policy explains how we collect, use, store and protect your
            personal information whenever you visit our website or book a
            consultation with us.
          </p>

          <p className="mt-4 text-sm text-slate-500">
            Last Updated: 19 December 2026
          </p>
        </div>

        {/* Section */}

        <section className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">
            1. Information We Collect
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            To provide an accurate and personalized Vedic Astrology
            consultation, we may collect the following information:
          </p>

          <ul className="mt-6 space-y-3 text-slate-600">
            <li>• Full Name</li>
            <li>• Email Address</li>
            <li>• Mobile Number</li>
            <li>• Date, Time and Place of Birth</li>
            <li>• Consultation Questions</li>
            <li>• Appointment & Booking Details</li>
            <li>• Payment Confirmation Information</li>
          </ul>

          <p className="mt-6 leading-8 text-slate-600">
            We only collect information that is necessary to deliver our
            consultation services effectively.
          </p>
        </section>

        {/* Section */}

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">
            2. How We Use Your Information
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Your information is used solely for providing and improving our
            services.
          </p>

          <ul className="mt-6 space-y-3 text-slate-600">
            <li>• Schedule and conduct your consultation</li>
            <li>• Prepare your Kundli and horoscope analysis</li>
            <li>• Share meeting details through Email or WhatsApp</li>
            <li>• Send booking confirmations and reminders</li>
            <li>• Respond to your queries</li>
            <li>• Maintain consultation records</li>
            <li>• Improve customer experience</li>
          </ul>
        </section>

        {/* Section */}

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">
            3. Payments
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Payments made through Astro Open are securely processed by trusted
            payment partners including Razorpay and PayPal.
          </p>

          <p className="mt-5 leading-8 text-slate-600">
            Astro Open never stores your debit card, credit card, banking
            credentials or payment passwords on our servers.
          </p>
        </section>

        {/* Section */}

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">
            4. Data Protection & Confidentiality
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Every consultation is treated with complete confidentiality.
            Personal information, birth details and consultation discussions are
            never sold, rented or shared with third parties except where
            required by law.
          </p>

          <p className="mt-5 leading-8 text-slate-600">
            We implement reasonable technical and organizational measures to
            protect your personal information from unauthorized access or
            misuse.
          </p>
        </section>

        {/* Section */}

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">
            5. Data Retention
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            We retain your information only for as long as necessary to provide
            our services, maintain booking records and comply with applicable
            legal or regulatory requirements.
          </p>
        </section>

        {/* Section */}

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">
            6. Your Rights
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            You may contact us at any time to:
          </p>

          <ul className="mt-6 space-y-3 text-slate-600">
            <li>• Request correction of your information</li>
            <li>• Update your contact details</li>
            <li>• Request deletion of your personal information where applicable</li>
            <li>• Ask questions regarding our privacy practices</li>
          </ul>
        </section>

        {/* Section */}

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">
            7. Policy Updates
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            This Privacy Policy may be updated from time to time to reflect
            changes in our services or legal requirements. The latest version
            will always be available on this page.
          </p>
        </section>

        {/* Contact */}

        <div className="mt-16 rounded-3xl border border-yellow-200 bg-yellow-50 p-10">

          <h2 className="text-3xl font-serif font-bold text-slate-900">
            Questions?
          </h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            If you have any questions regarding this Privacy Policy, please feel
            free to contact us.
          </p>

          <div className="mt-8 space-y-2 text-lg">
            <p>📧 contact@astroopen.in</p>
            <p>📞 +91 8792436633</p>
          </div>

        </div>

      </section>
    </main>
  );
}
