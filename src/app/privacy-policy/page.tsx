'use client';

const PrivacyPolicy = () => {
  return (
    <section className="bg-slate-50 min-h-screen py-16">
      <div className="container mx-auto px-6 max-w-4xl space-y-12">

        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-extrabold text-slate-900">Privacy Policy</h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Your privacy is important to us. Omega Real Homes is committed to protecting your personal information and ensuring a safe experience.
          </p>
        </div>

        {/* Glassmorphic content */}
        <div className="bg-white/10 backdrop-blur-md border border-slate-300/20 rounded-2xl p-8 shadow-lg space-y-8">
          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Information We Collect</h2>
            <p className="text-slate-700">
              We may collect personal information such as your name, email, phone number, and property preferences when you interact with our website or services.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">How We Use Your Information</h2>
            <p className="text-slate-700">
              Your information helps us provide personalized services, respond to inquiries, process bookings, and improve your overall experience.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Cookies & Tracking</h2>
            <p className="text-slate-700">
              We use cookies and similar technologies to enhance your browsing experience and understand user interactions on our site. You may disable cookies via your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Data Security</h2>
            <p className="text-slate-700">
              We implement reasonable measures to protect your data from unauthorized access, disclosure, or modification.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Third-Party Services</h2>
            <p className="text-slate-700">
              We may share limited information with trusted partners for analytics, marketing, or operational purposes, always under strict confidentiality agreements.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Your Rights</h2>
            <p className="text-slate-700">
              You can request access to, correction, or deletion of your personal data at any time by contacting us at <a href="mailto:info@omegarealhomes.com" className="underline">info@omegarealhomes.com</a>.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Policy Updates</h2>
            <p className="text-slate-700">
              Omega Real Homes may update this Privacy Policy periodically. We encourage you to review it regularly to stay informed about how we protect your information.
            </p>
          </section>

          <div className="text-center mt-8">
            <p className="text-slate-500 text-sm">&copy; 2006 - {new Date().getFullYear()} Omega Real Homes. All rights reserved.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
