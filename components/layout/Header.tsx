"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/machinery", label: "Machinery" },
  { href: "/products", label: "Products" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/departments", label: "Departments" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const { settings } = useSettings();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(query)}`;
      setSearchOpen(false);
      setQuery("");
    }
  };

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[#1e3a63]/80 bg-[#071426]/95 backdrop-blur-md">
      <div className="container-custom flex h-16 items-center justify-between px-4 md:h-20 md:px-8 lg:px-12">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={settings.logoUrl || "/logo-mark.png"}
            alt={settings.companyName}
            width={48}
            height={48}
            priority
            className="h-10 w-10 rounded-md bg-white object-contain p-0.5 md:h-12 md:w-12"
          />
          <span className="hidden whitespace-nowrap font-bold text-white sm:block">{settings.companyName}</span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
                pathname === link.href ? "text-[#7db4ff]" : "text-gray-300 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="rounded-lg p-2 text-gray-400 hover:bg-[#1e3a63] hover:text-white"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>
          <Link href="/contact#rfq" className="btn-primary text-sm !px-4 !py-2.5">
            Get Quote
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-gray-300 hover:text-white xl:hidden"
            aria-label="Menu"
              aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.form
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleSearch}
            className="overflow-hidden border-t border-[#1e3a63] px-4 py-3"
          >
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="input-field"
            />
          </motion.form>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="border-t border-[#1e3a63] bg-[#071426] max-h-[calc(100vh-4rem)] overflow-y-auto px-4 py-4 xl:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-4 py-3 font-medium ${
                  pathname === link.href ? "text-[#7db4ff]" : "text-gray-300"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact#rfq" onClick={() => setOpen(false)} className="btn-primary mt-4 w-full">
              Get Quote
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
