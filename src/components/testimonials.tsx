// components/TestimonialsSection.js

import { useState, useEffect } from 'react';

const TestimonialsSection = () => {
  const testimonials = [
    { id: 1, name: "Narayan", address: "Kathmandu, Nepal", content: "SDC Engineering delivered exceptional service on our infrastructure project, showcasing expertise and timely execution. Highly recommended!", date: "2024-03-26" },
    { id: 2, name: "Shiva", address: "Pokhara, Nepal", content: "Great experience with SDC Engineering. Their professionalism and attention to detail made our construction project a success. Fantastic team!", date: "2024-03-25" },
    { id: 3, name: "Ganesh", address: "Butwal, Nepal", content: "SDC Engineering provided top-notch consulting and training services. Their commitment to quality and client satisfaction is unmatched. Highly recommend!", date: "2024-03-24" },
  ];

  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTestimonialIndex(prevIndex =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Change testimonial every 5 seconds (adjust as needed)

    return () => clearInterval(intervalId);
  }, [testimonials.length]);

  return (
    <div className="container px-2 py-8 bg-slate-500">
      <div className="lg:max-w-6xl mx-auto lg:flex lg:items-start">
        <div className="lg:w-1/2 lg:pr-8 border border-slate-200 rounded-lg bg-slate-300">
          <div className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-amber-600">Testimonials</h2>
            <div className="relative h-40 flex">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`flex-1 absolute transition-all duration-1000 ${
                    index === currentTestimonialIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div className="px-4 py-2">
                    <p className="text-lg font-semibold text-blue-800">{testimonial.name}</p>
                    <p className="text-gray-500 italic mb-1">{testimonial.address}</p>
                    <p className="mb-2">{testimonial.content}</p>
                    <p className="text-gray-500 italic">{testimonial.date}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonialIndex(index)}
                  className={`w-3 h-3 bg-orange-500 rounded-full mx-1 focus:outline-none ${
                    index === currentTestimonialIndex ? 'opacity-100' : 'opacity-50'
                  }`}
                ></button>
              ))}
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 lg:pl-8">
          <div className="flex flex-col items-center">
            <div className="flex mb-4 mt-4">
             
            </div>
           
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;
