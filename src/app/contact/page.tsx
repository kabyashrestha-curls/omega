import Head from 'next/head';
import { MailIcon, PhoneIcon, ClockIcon, MapPinIcon, FacebookIcon, TwitterIcon } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { FaInstagram } from 'react-icons/fa';

const staticContactInfo = {
  id: 1,
  address: '177 Park Avenue, San Jose, CA 95113, USA',
  phone: '+1-408-214-5613',
 
  email: 'info@lepcinc.com',

  map_iframe: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3172.4481514873773!2d-121.8912584!3d37.3318976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fcca4d98e3bf1%3A0x82c958cc8681a9ae!2s177%20Park%20Ave%2C%20San%20Jose%2C%20CA%2095113%2C%20USA!5e0!3m2!1sen!2snp!4v1741318059708!5m2!1sen!2snp'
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
