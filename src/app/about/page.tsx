'use client';

const About = () => {
  return (
    <section className="bg-slate-50 text-slate-900 py-16">
      <div className="container mx-auto px-6 max-w-5xl space-y-16">

        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-extrabold tracking-tight text-slate-900">About Omega Real Homes</h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Connecting you to your dream property with transparency, elegance, and modern solutions.
          </p>
        </div>

        {/* Vision + Mission */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900">Our Vision</h2>
            <p className="text-slate-700">
              To be the most trusted and innovative real estate company in Nepal, making property buying and selling seamless for everyone.
            </p>

            <h2 className="text-3xl font-bold text-slate-900">Our Mission</h2>
            <p className="text-slate-700">
              Deliver exceptional real estate services with integrity, transparency, and personalized guidance for each client.
            </p>
          </div>

          <div className="bg-slate-800 p-8 rounded-xl shadow-lg text-stone-200">
            <h3 className="text-2xl font-bold mb-4">Our Core Values</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li className="font-semibold">Transparency in all transactions</li>
              <li className="font-semibold">Customer-first approach</li>
              <li className="font-semibold">Innovation & technology-driven solutions</li>
              <li className="font-semibold">Professionalism and integrity</li>
              <li className="font-semibold">Sustainable & responsible practices</li>
            </ul>
          </div>
        </div>

        {/* Commitment / CTA Section */}
        <div className="text-center space-y-6">
          <h2 className="text-4xl font-bold text-slate-900">Our Commitment</h2>
          <p className="text-slate-700 max-w-2xl mx-auto">
            At Omega Real Homes, we ensure a seamless experience for all property buyers and sellers. 
            Every client receives personalized attention and professional guidance from start to finish.
          </p>
          <a
            href="/contact"
            className="inline-block mt-4 bg-slate-900 hover:bg-slate-700 text-white font-bold px-8 py-3 rounded-lg transition-all duration-300"
          >
            Contact Us
          </a>
        </div>

      </div>
    </section>
  );
};

export default About;
