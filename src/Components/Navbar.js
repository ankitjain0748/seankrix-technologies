"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaBars,
  FaTimes,
  FaEnvelope,
  FaMapMarkerAlt,
  FaChevronDown,
} from "react-icons/fa";
import { LuPhoneCall } from "react-icons/lu";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about-us" },
  { name: "Services", path: "/services" },
  { name: "Training", path: "/training" },
  { name: "Blog", path: "/blogs" },
  { name: "Contact", path: "/contact" },
];

const toolLinks = [
  {
    name: "Website Cost Calculator",
    desc: "Apne budget ke hisab se price estimate dekhein",
    path: "/website-cost-calculator",
  },
  {
    name: "Free Website Audit",
    desc: "SEO, speed aur UI/UX free check karwayein",
    path: "/free-website-audit",
  },
  {
    name: "Free Consultation",
    desc: "Experts ke saath 1-on-1 strategy call book karein",
    path: "/free-consultation",
  },
  {
    name: "Website Maintenance",
    desc: "Monthly security, backup & updates plans",
    path: "/website-maintenance",
  },
  {
    name: "AI Business Solutions",
    desc: "AI chatbots & smart workflow automation",
    path: "/ai-business-solutions",
  },
  {
    name: "Website Redesign",
    desc: "Purani site ko modern & fast upgrade karein",
    path: "/website-redesign",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close desktop dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setToolsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0f172a]/95 backdrop-blur-md shadow-lg py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-[1230px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/seankrix_technologieslogo.png"
              alt="Seankrix Technologies Logo"
              width={120}
              height={50}
              className="object-cover"
              priority
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center md:gap-5 lg:gap-7">
            {navLinks.slice(0, 3).map((item, index) => (
              <Link
                key={index}
                href={item.path}
                className="relative !text-white text-[14px] lg:text-[15px] font-medium transition duration-300 hover:!text-[#00BFFF] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#00BFFF] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.name}
              </Link>
            ))}

            {/* Tools Dropdown (Desktop) */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setToolsOpen(true)}
              onMouseLeave={() => setToolsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setToolsOpen((prev) => !prev)}
                className="flex items-center gap-1.5 !text-white text-[14px] lg:text-[15px] font-medium transition duration-300 hover:!text-[#00BFFF] cursor-pointer py-1"
              >
                <span>Tools</span>
                <FaChevronDown
                  size={11}
                  className={`transition-transform duration-300 ${
                    toolsOpen ? "rotate-180 text-[#00BFFF]" : ""
                  }`}
                />
              </button>

              {/* Dropdown Panel */}
              <div
                className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[340px] transition-all duration-200 ${
                  toolsOpen
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-2 pointer-events-none"
                }`}
              >
                <div className="bg-[#0f172a]/98 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/60 p-2.5 space-y-1">
                  {toolLinks.map((tool) => (
                    <Link
                      key={tool.path}
                      href={tool.path}
                      onClick={() => setToolsOpen(false)}
                      className="block px-3.5 py-2.5 rounded-xl hover:bg-[#00BFFF]/10 border border-transparent hover:border-[#00BFFF]/30 transition group"
                    >
                      <p className="text-sm font-semibold text-white group-hover:text-[#00BFFF] transition">
                        {tool.name}
                      </p>
                      <p className="text-[11px] text-gray-400 mt-0.5">
                        {tool.desc}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {navLinks.slice(3).map((item, index) => (
              <Link
                key={index}
                href={item.path}
                className="relative !text-white text-[14px] lg:text-[15px] font-medium transition duration-300 hover:!text-[#00BFFF] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#00BFFF] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-3 lg:gap-5 shrink-0">
            {/* Social Icons (hidden on tight md tablets, visible on lg+) */}
            <div className="hidden lg:flex items-center gap-2.5">
              <Link
                href="https://www.instagram.com/seankrix_technologies_/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#00BFFF] hover:bg-[#0099cc] text-white p-2 rounded-full transition duration-300"
              >
                <FaInstagram size={14} />
              </Link>

              <Link
                href="https://www.facebook.com/profile.php?id=61589234190650"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#00BFFF] hover:bg-[#0099cc] text-white p-2 rounded-full transition duration-300"
              >
                <FaFacebookF size={14} />
              </Link>

              <Link
                href="https://www.linkedin.com/in/seankrix-technologies-73b269407/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#00BFFF] hover:bg-[#0099cc] text-white p-2 rounded-full transition duration-300"
              >
                <FaLinkedinIn size={14} />
              </Link>
            </div>

            {/* Contact Button */}
            <Link
              href="/free-consultation"
              className="bg-[#00BFFF] hover:bg-[#0099cc] text-slate-950 px-4 lg:px-5 py-2 rounded-full text-sm font-bold transition duration-300 whitespace-nowrap"
            >
              Get In Touch
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setIsOpen(true)}
            className="md:hidden text-white text-2xl cursor-pointer"
          >
            <FaBars />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-screen w-[300px] sm:w-[320px] bg-[#0f172a] z-[60] transform transition-transform duration-500 overflow-y-auto flex flex-col justify-between pb-8 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-white/10 sticky top-0 bg-[#0f172a] z-10">
            <Image
              src="/seankrix_technologieslogo.png"
              alt="Seankrix Technologies Logo"
              width={110}
              height={40}
            />

            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setIsOpen(false)}
              className="text-white text-2xl cursor-pointer"
            >
              <FaTimes />
            </button>
          </div>

          {/* Menu */}
          <div className="flex flex-col p-6 gap-4">
            {navLinks.slice(0, 3).map((item, index) => (
              <Link
                key={index}
                href={item.path}
                onClick={() => setIsOpen(false)}
                className="text-white text-[16px] border-b border-white/10 pb-3 hover:text-[#00BFFF] transition duration-300"
              >
                {item.name}
              </Link>
            ))}

            {/* Mobile Tools Accordion */}
            <div className="border-b border-white/10 pb-3">
              <button
                type="button"
                onClick={() => setMobileToolsOpen((prev) => !prev)}
                className="w-full flex items-center justify-between text-white text-[16px] hover:text-[#00BFFF] transition duration-300 cursor-pointer"
              >
                <span>Free Tools &amp; Solutions</span>
                <FaChevronDown
                  size={13}
                  className={`transition-transform duration-300 ${
                    mobileToolsOpen ? "rotate-180 text-[#00BFFF]" : ""
                  }`}
                />
              </button>

              {mobileToolsOpen && (
                <div className="mt-3 pl-3 space-y-2.5 border-l-2 border-[#00BFFF]/50">
                  {toolLinks.map((tool) => (
                    <Link
                      key={tool.path}
                      href={tool.path}
                      onClick={() => setIsOpen(false)}
                      className="block text-sm text-gray-300 hover:text-[#00BFFF] py-1 transition"
                    >
                      {tool.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(3).map((item, index) => (
              <Link
                key={index}
                href={item.path}
                onClick={() => setIsOpen(false)}
                className="text-white text-[16px] border-b border-white/10 pb-3 hover:text-[#00BFFF] transition duration-300"
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/free-consultation"
              onClick={() => setIsOpen(false)}
              className="mt-2 text-center bg-[#00BFFF] hover:bg-[#0099cc] text-slate-950 font-bold py-3 rounded-xl text-sm transition"
            >
              Book Free Consultation
            </Link>
          </div>
        </div>

        {/* Contact Info & Social */}
        <div>
          <div className="px-6 mt-4 space-y-5">
            <div className="flex items-start gap-4">
              <div className="text-[#00BFFF] text-xl mt-1">
                <LuPhoneCall />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Phone</p>
                <p className="text-gray-400 text-xs">+91 8824744976</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-[#00BFFF] text-xl mt-1">
                <FaEnvelope />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Email</p>
                <p className="text-gray-400 text-xs break-all">
                  info@seankrixtechnologies.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-[#00BFFF] text-xl mt-1">
                <FaMapMarkerAlt />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Location</p>
                <p className="text-gray-400 text-xs">Jaipur, Rajasthan</p>
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex gap-3 px-6 mt-7">
            <Link
              href="https://www.instagram.com/seankrix_technologies_/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#00BFFF] hover:text-slate-950 transition duration-300"
            >
              <FaInstagram />
            </Link>

            <Link
              href="https://www.facebook.com/profile.php?id=61589234190650"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#00BFFF] hover:text-slate-950 transition duration-300"
            >
              <FaFacebookF />
            </Link>

            <Link
              href="https://www.linkedin.com/in/seankrix-technologies-73b269407/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#00BFFF] hover:text-slate-950 transition duration-300"
            >
              <FaLinkedinIn />
            </Link>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 z-50"
        />
      )}
    </>
  );
}