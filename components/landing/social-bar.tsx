"use client";

import Link from "next/link";

export function SocialBar() {
  const socialLinks = [
    { href: "#", icon: "fab fa-linkedin", color: "bg-blue-600 hover:bg-blue-700" },
    { href: "#", icon: "fab fa-instagram", color: "bg-gradient-to-br from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700" },
    { href: "#", icon: "fab fa-x-twitter", color: "bg-gray-900 hover:bg-gray-800" },
    { href: "#", icon: "fab fa-tiktok", color: "bg-black hover:bg-gray-900" },
    { href: "#", icon: "fab fa-whatsapp", color: "bg-green-500 hover:bg-green-600" },
    { href: "#", icon: "far fa-envelope", color: "bg-purple-600 hover:bg-purple-700" },
  ];

  return (
    <div className="fixed left-5 top-1/2 -translate-y-1/2 flex flex-col gap-[18px] z-[999]">
      {socialLinks.map((social, index) => (
        <Link
          key={index}
          href={social.href}
          className={`${social.color} w-12 h-12 rounded-full flex items-center justify-center text-white text-xl shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className={social.icon}></i>
        </Link>
      ))}
    </div>
  );
}

