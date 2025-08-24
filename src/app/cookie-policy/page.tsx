'use client';
import { useState } from 'react';

export default function Page() {
  const [showCookieConsent, setShowCookieConsent] = useState(true);

  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Cookie Policy</h1>
      <div className="prose max-w-none">
        <p className="text-gray-600 mb-6">Effective Date: August 24, 2025</p>
        
        <p className="mb-6">
          This Cookie Policy explains how Omega Real Homes uses cookies and similar technologies 
          on our website https://omegarealhomes.com/. By continuing to browse or use our Services, 
          you agree to the use of cookies as described in this Policy.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">1. What Are Cookies?</h2>
          <p>
            Cookies are small text files stored on your device when you visit a website. 
            They help us recognize your device, remember your preferences, and improve your 
            browsing experience.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">2. Types of Cookies We Use</h2>
          <ul className="list-disc pl-6">
            <li className="mb-2">
              <span className="font-semibold">Essential Cookies</span> – Required for website 
              functionality (e.g., login, account access, security).
            </li>
            <li className="mb-2">
              <span className="font-semibold">Performance Cookies</span> – Help us understand 
              how users interact with our site (e.g., Google Analytics).
            </li>
            <li className="mb-2">
              <span className="font-semibold">Functional Cookies</span> – Remember user 
              preferences such as language, region, or saved searches.
            </li>
            <li className="mb-2">
              <span className="font-semibold">Advertising Cookies</span> – Deliver personalized 
              property recommendations and relevant ads.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">3. Why We Use Cookies</h2>
          <p>We use cookies to:</p>
          <ul className="list-disc pl-6">
            <li>Provide a secure and smooth browsing experience.</li>
            <li>Remember your preferences (e.g., saved properties).</li>
            <li>Analyze website traffic and improve our Services.</li>
            <li>Show you property recommendations and relevant offers.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">4. Managing Cookies</h2>
          <p>
            You can control or disable cookies through your browser settings. Please note 
            that disabling certain cookies may limit your ability to use some features of our site.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">5. Third-Party Cookies</h2>
          <p>
            We may allow trusted third parties (e.g., analytics providers, ad networks) to 
            place cookies on your device to support website performance and personalized services.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">6. Changes to This Policy</h2>
          <p>
            We may update this Cookie Policy from time to time. Any updates will be posted 
            on this page with a new effective date.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">7. Contact Us</h2>
          <p>If you have any questions about our Cookie Policy, please contact us:</p>
          <p className="mt-2">
            Email: <a href="mailto:info@omegarealhomes.com" className="text-blue-600 hover:underline">
              info@omegarealhomes.com
            </a>
          </p>
          <p>Location: Kathmandu, Nepal</p>
        </section>
      </div>

      {/* Cookie Consent Pop-up */}
      {showCookieConsent && (
        <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 shadow-lg">
          <div className="container mx-auto max-w-4xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="mb-2 font-semibold">We Value Your Privacy</p>
              <p className="text-sm text-gray-300">
                Omega Real Homes uses cookies to improve your browsing experience, analyze site 
                traffic, and show you personalized property recommendations.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center md:justify-end">
              <button
                onClick={() => setShowCookieConsent(false)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
              >
                Accept All
              </button>
              <button
                onClick={() => setShowCookieConsent(false)}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-md transition-colors"
              >
                Reject
              </button>
              <a
                href="/cookie-policy"
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-md transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
