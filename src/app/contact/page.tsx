import Head from 'next/head';
import { MailIcon, PhoneIcon, ClockIcon, MapPinIcon, FacebookIcon, TwitterIcon } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { FaInstagram } from 'react-icons/fa';

const staticContactInfo = {
  id: 1,
  address: 'Kathmandu, Nepal',
  phone: '+977 9851219883',
 
  email: 'info@omegarealhomes.com',

  map_iframe: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28266.38515826583!2d85.32372198634215!3d27.67717862675955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19f2804a02bf%3A0x85468199859b2d8d!2sKoteshwor%2C%20Kathmandu%2044600!5e0!3m2!1sen!2snp!4v1742536372189!5m2!1sen!2snp'
};

export default function ContactUs() {
  return (
    <>
      <Head>
        <title>Contact Us</title>
        <meta name="description" content="Contact Us page for our business" />
      </Head>

      <div className="bg-slate-800">
        <div className="container mx-auto">
          <div className="md:flex justify-between items-start bg-slate-700 shadow-lg rounded-lg p-8">
            {/* Left column with contact details */}
            <div className="md:w-1/3 mb-8 md:mb-0 mt-4">
              <h3 className="text-xl font-semibold mb-6 text-slate-400">Contact Information</h3>
              <div className="flex items-center mb-4">
                <MapPinIcon size={20} className="mr-3 text-slate-400" />
                <p className="text-slate-300">{staticContactInfo.address}</p>
              </div>
              <div className="flex items-center mb-4">
                <PhoneIcon size={20} className="mr-3 text-slate-400" />
                <p className="text-slate-300">{staticContactInfo.phone}</p>
              </div>
              <div className="flex items-center mb-4">
                <MailIcon size={20} className="mr-3 text-slate-400" />
                <p className="text-slate-300">{staticContactInfo.email}</p>
              </div>
              
           
            </div>

            {/* Right column with contact form */}
            <div className="md:w-2/3">
              <ContactForm />
            </div>
          </div>
        </div>

        {/* Google Maps Wrapper */}
        <div className="container mx-auto">
          <div className="h-96 bg-slate-600 overflow-hidden shadow-lg">
            <iframe
              src={staticContactInfo.map_iframe}
              width="100%"
              height="100%"
              style={{ border: '0' }}
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
}
