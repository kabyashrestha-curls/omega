'use client';

export default function TermsOfService() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Terms of Service</h1>
      <div className="prose max-w-none">
        <p className="text-gray-600 mb-6">Effective Date: August 24, 2025</p>
        
        <p className="mb-6">
          Welcome to Omega Real Homes. By accessing or using our website https://omegarealhomes.com/, 
          mobile applications, or services (collectively, the "Services"), you agree to comply with 
          and be bound by these Terms of Service ("Terms"). Please read them carefully before using 
          our platform.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
          <p>
            By using our Services, you agree to these Terms and our Privacy Policy. If you do not 
            agree, please discontinue use immediately.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">2. Eligibility</h2>
          <ul className="list-disc pl-6">
            <li>You must be at least 18 years old to use our Services.</li>
            <li>By using the platform, you confirm that you have the legal capacity to enter into binding agreements.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">3. Our Services</h2>
          <p>Omega Real Homes provides:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>Property listing and advertising services.</li>
            <li>Property management solutions.</li>
            <li>A network of real estate agents and professionals (engineers, electricians, plumbers, painters, carpenters, masons, welders, etc.).</li>
            <li>Opportunities for individuals to connect with service providers, buy, sell, or rent properties.</li>
          </ul>
          <p>We act only as a facilitator/platform and are not a direct party to property transactions unless explicitly stated.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">4. User Responsibilities</h2>
          <p>By using our Services, you agree to:</p>
          <ul className="list-disc pl-6">
            <li>Provide accurate, truthful, and updated information when listing properties or registering.</li>
            <li>Use the platform only for lawful purposes and in compliance with Nepalese laws.</li>
            <li>Not post fraudulent, misleading, or illegal listings.</li>
            <li>Not misuse, hack, or disrupt the Services in any manner.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">5. Property Listings</h2>
          <ul className="list-disc pl-6">
            <li>All property details provided by users are their sole responsibility.</li>
            <li>Omega Real Homes does not guarantee the accuracy, completeness, or legal validity of property listings.</li>
            <li>Users are encouraged to verify property ownership, documents, and authenticity independently before making any transactions.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">6. Payments and Fees</h2>
          <ul className="list-disc pl-6">
            <li>Some Services may require fees (e.g., featured listings, management services).</li>
            <li>All payments are non-refundable unless otherwise stated in writing.</li>
            <li>We use secure third-party payment processors, and users agree to comply with their terms.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">7. Third-Party Services</h2>
          <p>
            Our platform connects you with independent professionals (e.g., agents, electricians, carpenters). 
            Omega Real Homes is not responsible for the quality, safety, or outcome of services provided by 
            third-party professionals.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">8. Limitation of Liability</h2>
          <p>Omega Real Homes shall not be held liable for:</p>
          <ul className="list-disc pl-6">
            <li>Any disputes, losses, or damages arising from property transactions between users.</li>
            <li>Fraudulent or false information provided by other users or third parties.</li>
            <li>Service delays, technical issues, or interruptions on the website.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">9. Termination of Use</h2>
          <p>We reserve the right to suspend or terminate your account at any time if you:</p>
          <ul className="list-disc pl-6">
            <li>Violate these Terms.</li>
            <li>Engage in fraudulent, unlawful, or harmful activity.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">10. Intellectual Property</h2>
          <ul className="list-disc pl-6">
            <li>All content on the platform (text, graphics, logos, images, software) is the property of Omega Real Homes.</li>
            <li>Users may not copy, distribute, or use our intellectual property without prior written permission.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">11. Privacy Policy</h2>
          <p>
            Your use of our Services is also governed by our <a href="/privacy-policy" className="text-blue-600 hover:underline">Privacy Policy</a>, 
            which explains how we collect, use, and protect your personal data.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">12. Governing Law</h2>
          <p>
            These Terms shall be governed by and interpreted in accordance with the laws of Nepal. 
            Any disputes shall be subject to the exclusive jurisdiction of the courts in Kathmandu, Nepal.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">13. Amendments</h2>
          <p>
            Omega Real Homes may update or revise these Terms at any time. Continued use of our 
            Services after updates constitutes your acceptance of the revised Terms.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">14. Contact Us</h2>
          <p>For questions or concerns regarding these Terms, please contact us:</p>
          <p className="mt-2">
            Email: <a href="mailto:info@omegarealhomes.com" className="text-blue-600 hover:underline">info@omegarealhomes.com</a>
          </p>
          <p>Location: Kathmandu, Nepal</p>
        </section>
      </div>
    </div>
  );
}
