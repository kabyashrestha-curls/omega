const withPWA = require('next-pwa')({
	dest: 'public',
	disable: process.env.NODE_ENV === 'development', // disables PWA in dev automatically
	register: true,
	skipWaiting: true,
  });
  
  module.exports = withPWA({
	reactStrictMode: true,
	eslint: {
	  ignoreDuringBuilds: true,
	},
	images: {
	  remotePatterns: [
		{
		  protocol: 'https',
		  hostname: '4yhm1c3opubcesul.public.blob.vercel-storage.com',
		  pathname: '/**',
		},
		{
		  protocol: 'https',
		  hostname: 'via.placeholder.com',
		  pathname: '/**',
		},
		{
		  protocol: 'https',
		  hostname: 'ktmguide.curllabs.com',
		  pathname: '/**',
		},
		{
		  protocol: 'https',
		  hostname: 'ktmguide.com.np',
		  pathname: '/**',
		},
		{
		  protocol: 'https',
		  hostname: 'www.ktmguide.com.np',
		  pathname: '/**',
		},
		{
		  protocol: 'https',
		  hostname: 'www.ktmguide.com',
		  pathname: '/**',
		},
		{
		  protocol: 'http',
		  hostname: '147.93.131.37',
		  pathname: '/images/**',
		},
		{
		  protocol: 'https',
		  hostname: 'lh5.googleusercontent.com',
		  pathname: '/p/**',
		},
		{
		  protocol: 'https',
		  hostname: 'images.ktmguide.com.np',
		  pathname: '/**',
		},
	  ],
	},
	async rewrites() {
	  return [
		{
		  source: '/sitemap.xml',
		  destination: '/api/sitemap.xml',
		},
		{
		  source: '/robots.txt',
		  destination: '/api/robots.txt',
		},
	  ];
	},
  });
  