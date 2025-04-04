'use client';

import Link from 'next/link';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const PropertyLinks: React.FC = () => {
  const links = [
    { label: 'House', href: '/find-properties?search=&propertyType=House' },
    { label: 'Land', href: '/find-properties?search=&propertyType=Land' },
    { label: 'For Sale', href: '/find-properties?search=&transactionType=For%20Sale' },
    { label: 'For Lease', href: '/find-properties?search=&transactionType=For%20Lease' },
    { label: 'View All', href: '/find-properties' },
  ];

  const services1 = [
 
    { label: 'Amin', href: '/amin' },
    { label: 'Engineer', href: '/engineer' },
    { label: 'Surveyor', href: '/surveyor' },
    { label: 'Architects', href: '/architects' },
    { label: 'Civil Engineer', href: '/civil-engineer' },
  ];

  const services2 = [
 
  
    { label: 'List your property', href: '/list-property' },
    { label: 'Property Management', href: '/property-management' },
    { label: 'Become our Agent', href: '/become-agent' },
    { label: 'Careers', href: '/careers' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 text-sm text-gray-800">
      {/* Left: Property Filter Links */}
      <div className="bg-gradient-to-b from-gray-100 to-gray-200 p-4 shadow-md">
        <h2 className="text-base font-semibold text-lime-600 mb-2">Find Properties</h2>
        <ul className="space-y-1">
          {links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="block px-3 py-1 rounded hover:bg-lime-500 transition-colors duration-200"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Middle-Left: Services Part 1 */}
      <div className="bg-gradient-to-b from-gray-100 to-gray-200 p-4 shadow-md">
        <h2 className="text-base font-semibold text-lime-600 mb-2">Services</h2>
        <ul className="space-y-1">
          {services1.map((service) => (
            <li key={service.label}>
              <Link
                href={service.href}
                className="block px-3 py-1 rounded hover:bg-lime-500 transition-colors duration-200"
              >
                {service.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Middle-Right: Services Part 2 */}
      <div className="bg-gradient-to-b from-gray-100 to-gray-200 p-4 shadow-md">
        <h2 className="text-base font-semibold text-lime-600 mb-2">More Services</h2>
        <ul className="space-y-1">
          {services2.map((service) => (
            <li key={service.label}>
              <Link
                href={service.href}
                className="block px-3 py-1 rounded hover:bg-lime-500 transition-colors duration-200"
              >
                {service.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Right: Contact Info */}
      <div className="bg-gradient-to-b from-gray-100 to-gray-200 p-4 shadow-md">
        <h2 className="text-base font-semibold text-lime-600 mb-2">Contact Us</h2>
        <div className="space-y-2 text-xs text-gray-600">
          <div className="flex items-center gap-2">
            <FaPhoneAlt className="text-lime-600" />
            <a href="tel:+9779851219883" className="hover:text-lime-500">
              +977 9851219883
            </a>
          </div>
          <div className="flex items-center gap-2">
            <FaEnvelope className="text-lime-600" />
            <a href="mailto:info@omegarealhomes.com" className="hover:text-lime-500">
              info@omegarealhomes.com
            </a>
          </div>
          <div className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-lime-600" />
            <span>Kathmandu, Nepal</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyLinks;
