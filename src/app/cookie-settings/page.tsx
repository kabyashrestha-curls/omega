'use client';
import { useState } from 'react';
import { useCookieConsent } from '@/context/CookieContext';
import { FaCookie, FaCheckCircle, FaChartBar, FaBullhorn, FaUser } from 'react-icons/fa';

export default function Page() {
  const { consent, showSettings } = useCookieConsent();

  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Cookie Policy</h1>
      {/* Cookie Status Card */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8 border border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <FaCookie className="h-6 w-6 text-orange-500" />
          <h2 className="text-xl font-semibold">Your Cookie Preferences</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center gap-2">
              <FaCheckCircle className="h-4 w-4 text-green-500" />
              <span className="font-medium">Necessary</span>
            </div>
            <span className="text-green-600 text-sm font-medium">Always Active</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2">
              <FaChartBar className="h-4 w-4 text-blue-500" />
              <span className="font-medium">Analytics</span>
            </div>
            <span className={`text-sm font-medium ${consent.analytics ? 'text-green-600' : 'text-red-500'}`}>
              {consent.analytics ? 'Enabled' : 'Disabled'}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2">
              <FaBullhorn className="h-4 w-4 text-purple-500" />
              <span className="font-medium">Marketing</span>
            </div>
            <span className={`text-sm font-medium ${consent.marketing ? 'text-green-600' : 'text-red-500'}`}>
              {consent.marketing ? 'Enabled' : 'Disabled'}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2">
              <FaUser className="h-4 w-4 text-orange-500" />
              <span className="font-medium">Preferences</span>
            </div>
            <span className={`text-sm font-medium ${consent.preferences ? 'text-green-600' : 'text-red-500'}`}>
              {consent.preferences ? 'Enabled' : 'Disabled'}
            </span>
          </div>
        </div>

        <button
          onClick={showSettings}
          className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Change Cookie Settings
        </button>
      </div>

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
    </main>
  );
}
