"use client";
import CallToAction from '@/components/calltoaction';
import RecentPosts from '@/components/RecentPosts';
import { useEffect, useState } from 'react';
import { FaEnvelope, FaPhone, FaGlobeAsia } from 'react-icons/fa';
//test
interface TeamMember {
  name: string;
  position: string;
  biography: string;
  email: string;
  socialLinks: string;
  phone: string;
  avatarImageUrl: string;
}

interface AboutData {
  title: string;
  image_url: string;
  description: string;
  company_policy: string;
  vision: string;
  our_team: TeamMember[];
}

const About = () => {
  const [aboutData, setAboutData] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/get-about')
      .then((response) => response.json())
      .then((data) => {
        setAboutData(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching about data:', error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container mx-auto bg-slate-700 ">
      {/* Full-width header image */}
      {loading ? (
        <div className="w-full h-96 bg-gray-300 animate-pulse"></div>
      ) : (
        aboutData && (
          <div className="w-full h-96 relative">
            <img
              src={aboutData.image_url}
              alt="Company"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <h1 className="text-4xl font-bold text-white">{aboutData.title}</h1>
            </div>
          </div>
        )
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
        {/* Main content */}
        <div className="col-span-2 p-5 bg-slate-300">
          <section className="mb-8">
            {loading ? (
              <div className="h-20 bg-gray-300 animate-pulse rounded"></div>
            ) : (
              <div dangerouslySetInnerHTML={{ __html: aboutData?.description || '' }} />
            )}
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Our Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ">
              {loading
                ? Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="border p-4 rounded-lg shadow-md bg-slate-300 animate-pulse">
                      <div className="w-32 h-32 bg-gray-300 rounded-full mb-4 mx-auto"></div>
                      <div className="h-6 bg-gray-300 rounded mb-2 mx-auto"></div>
                      <div className="h-4 bg-gray-300 rounded mb-2 mx-auto"></div>
                      <div className="h-4 bg-gray-300 rounded mb-4 mx-auto"></div>
                    </div>
                  ))
                : aboutData?.our_team.map((member, index) => (
                    <div key={index} className="border p-4 rounded-lg shadow-md bg-slate-300">
                      <img
                        src={member.avatarImageUrl || '/default-avatar.png'}
                        alt={member.name}
                        className="w-32 h-32 object-cover rounded-full mb-4 mx-auto"
                      />
                      <h3 className="text-xl font-bold text-center">{member.name}</h3>
                      <p className="text-center text-gray-600">{member.position}</p>
                      <p className="mt-4">{member.biography}</p>
                      <div className="mt-4">
                        <p className="flex items-center">
                          <FaEnvelope className="mr-2 text-slate-500" />
                          <a href={`mailto:${member.email}`} className="text-slate-500">
                            {member.email}
                          </a>
                        </p>
                        <p className="flex items-center mt-2 text-slate-500">
                          <FaPhone className="mr-2 " />
                          {member.phone}
                        </p>
                        <p className="flex items-center mt-2">
                          <FaGlobeAsia className="mr-2 text-slate-500" />
                          <a href={member.socialLinks} className="text-slate-500">
                            {member.socialLinks}
                          </a>
                        </p>
                      </div>
                    </div>
                  ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="col-span-1 rounded-lg ">
          <section className="mb-8">
            <CallToAction />
          </section>

          <section className="mb-8">
            <RecentPosts />
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
