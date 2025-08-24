import { NextResponse } from 'next/server';

export async function GET() {
  const aboutData = {
    title: "About Us – Omega Real Homes",
    description: `
      <p>At Omega Real Homes, we believe that finding the right home or property should be a journey of trust, ease, and satisfaction. Based in Kathmandu, Nepal, we are more than just a real estate platform—we are a community-driven marketplace that connects people with the right opportunities and the right professionals.</p>
      <p>Our mission is simple: to make property buying, selling, and management transparent, convenient, and reliable. From residential homes to commercial spaces, we provide a seamless platform where clients can browse, list, and manage properties with confidence.</p>
      <p>What makes us different is our integrated network of trusted professionals, including engineers, electricians, plumbers, painters, carpenters, masons, welders, and more. Ensuring that every aspect of property ownership and maintenance is covered under one roof. Whether you are a first-time buyer, a property investor, or someone looking to sell, our team and partner network work hand-in-hand to provide complete support.</p>
    `,
    vision: "To become Nepal's most trusted and comprehensive real estate hub, where individuals, families, and businesses find not just properties, but also the professional support they need to turn those spaces into true homes and investments.",
    our_team: [
      {
        name: "John Doe",
        position: "CEO",
        biography: "John has over 15 years of experience in real estate development.",
        email: "john.doe@omegarealhomes.com",
        socialLinks: "https://linkedin.com/in/johndoe",
        phone: "+977-9801234567",
        avatarImageUrl: "/uploads/user_nopic.jpg"
      },
      {
        name: "Jane Smith",
        position: "Head of Operations",
        biography: "Jane oversees all operational aspects of Omega Real Homes.",
        email: "jane.smith@omegarealhomes.com",
        socialLinks: "https://linkedin.com/in/janesmith",
        phone: "+977-9807654321",
        avatarImageUrl: "/uploads/user_nopic.jpg"
      }
    ]
  };

  return NextResponse.json(aboutData);
}
