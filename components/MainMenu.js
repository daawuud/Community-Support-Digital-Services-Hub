"use client";

import { useState } from "react";
import { X, Menu, Mail } from "lucide-react";
import { navItems, siteConfig } from "@/data/site";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function MainMenu() {
  const [open, setOpen] = useState(false);

  return (
    <header className="mainMenu">
      <a className="brand" href="#home" aria-label={`${siteConfig.name} home`}>
        <span className="brandMark" aria-hidden="true">
          CS
        </span>
        <span>{siteConfig.name}</span>
      </a>

      <nav className="desktopNav" aria-label="Main menu">
        {navItems.map((item) => (
          <a href={item.href} key={item.label} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>

      <LanguageSwitcher />

      <a className="menuCta" href={siteConfig.requestSupportPath}>
        <Mail size={17} aria-hidden="true" />
        Request Support
      </a>

      <button
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        className="mobileMenuButton"
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>

      {open ? (
        <nav className="mobileNav" aria-label="Mobile menu">
          {navItems.map((item) => (
            <a href={item.href} key={item.label} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
