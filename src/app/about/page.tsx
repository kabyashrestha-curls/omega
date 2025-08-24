'use client';
import { useEffect, useState } from 'react';

interface AboutData {
  title: string;
  description: string;
  vision: string;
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
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {loading ? (
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-gray-200 rounded w-1/2 mx-auto"></div>
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            <div className="h-4 bg-gray-200 rounded w-4/5"></div>
          </div>
        </div>
      ) : (
        <>
          <h1 className="text-4xl font-bold mb-8 text-center">{aboutData?.title}</h1>

          {/* Description Section */}
          <div className="prose max-w-none mb-12 text-gray-700"
            dangerouslySetInnerHTML={{ __html: aboutData?.description || '' }}
          />

          {/* Vision Section */}
          <div className="bg-blue-50 p-8 rounded-lg mb-12">
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-gray-700">{aboutData?.vision}</p>
          </div>
        </>
      )}
    </div>
  );
};

export default About;
