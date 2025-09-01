// HeroCards.tsx
'use client';

import Link from "next/link";
import { PlusIcon, UserIcon, EyeIcon } from "@heroicons/react/24/solid";

export default function HeroCards() {
  const cards = [
    {
      title: "Add Property",
      description: "List your property and reach thousands of potential clients.",
      icon: PlusIcon,
      href: "/add-property",
      bgGradient: "bg-gradient-to-br from-slate-700/30 to-slate-500/20",
    },
    {
      title: "Create Profile",
      description: "Sign up to create your professional profile and get discovered.",
      icon: UserIcon,
      href: "/login",
      bgGradient: "bg-gradient-to-br from-stone-700/30 to-stone-500/20",
    },
    {
      title: "Get Visibility",
      description: "Boost your profile views and gain maximum visibility.",
      icon: EyeIcon,
      href: "/",
      bgGradient: "bg-gradient-to-br from-gray-700/30 to-gray-500/20",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
      {cards.map((card) => (
        <Link
          key={card.title}
          href={card.href}
          className={`relative flex flex-col items-start p-6 rounded-2xl backdrop-blur-lg border border-white/20 shadow-lg transition-transform hover:scale-105 hover:shadow-2xl ${card.bgGradient}`}
        >
          <div className="flex items-center justify-center h-12 w-12 rounded-full bg-stone-100 mb-4">
            <card.icon className="h-6 w-6 text-slate-600" />
          </div>
          <h3 className="text-xl font-semibold text-slate-600 mb-2">{card.title}</h3>
          <p className="text-sm text-slate-500">{card.description}</p>
          <span className="mt-4 inline-block text-sky-600 font-medium text-sm hover:underline">
            Go &rarr;
          </span>
        </Link>
      ))}
    </section>
  );
}
