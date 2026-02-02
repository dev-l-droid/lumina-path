"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import LanguageSelector from "./LanguageSelector";

const Navbar = () => {
  const { t } = useLanguage();

  return (
    <nav className="navbar">
      <div className="container">
        <div className="logo">
          <Link href="/">{t("common.brand")}</Link>
        </div>

        <div className="nav-links">
          <Link href="/tarot" className="nav-item">
            {t("nav.tarot")}
          </Link>
          <Link href="/fortune-cookie" className="nav-item">
            {t("nav.fortuneCookie")}
          </Link>
        </div>

        <div className="nav-actions">
          <LanguageSelector />
        </div>
      </div>

      <style jsx>{`
        .navbar {
          height: 72px;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          position: sticky;
          top: 0;
          background: rgba(255, 253, 255, 0.8);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          z-index: 1000;
        }
        .container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 24px;
        }
        .logo {
          font-weight: 900;
          font-size: 1.6rem;
          color: var(--primary);
          letter-spacing: -0.03em;
          filter: drop-shadow(0 0 8px rgba(109, 40, 217, 0.2));
        }
        .nav-links {
          display: flex;
          gap: 3rem;
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
        }
        .nav-item {
          color: var(--foreground);
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          font-weight: 600;
          font-size: 0.95rem;
          opacity: 0.7;
          position: relative;
        }
        .nav-item:after {
          content: "";
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--primary);
          transition: width 0.3s;
          border-radius: 2px;
        }
        .nav-item:hover {
          opacity: 1;
          color: var(--primary);
        }
        .nav-item:hover:after {
          width: 100%;
        }
        .nav-actions {
          display: flex;
          align-items: center;
        }
        @media (max-width: 768px) {
          .nav-links {
            position: static;
            transform: none;
            gap: 1.5rem;
            margin-right: 1.5rem;
          }
          .logo {
            font-size: 1.25rem;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
