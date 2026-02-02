"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="legal-links">
          <Link href="/privacy">{t("nav.privacy")}</Link>
          <span className="divider">|</span>
          <Link href="/terms">{t("nav.terms")}</Link>
        </div>

        <div className="contact">
          {t("footer.contact")} :{" "}
          <a href="mailto:support@luminapath.com">support@luminapath.com</a>
        </div>

        <div className="disclaimer">{t("footer.disclaimer")}</div>

        <div className="copyright">{t("footer.copyright")}</div>
      </div>

      <style jsx>{`
        .footer {
          padding: 60px 24px;
          border-top: 1px solid var(--border);
          background: var(--surface);
          text-align: center;
          color: var(--secondary);
          font-size: 0.9rem;
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .legal-links {
          display: flex;
          justify-content: center;
          gap: 1rem;
          font-weight: 600;
          color: var(--foreground);
        }
        .legal-links a:hover {
          color: var(--primary);
        }
        .divider {
          color: var(--border);
          font-weight: normal;
        }
        .contact a {
          color: var(--primary);
          text-decoration: underline;
        }
        .disclaimer {
          font-size: 0.85rem;
          opacity: 0.8;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }
        .copyright {
          margin-top: 1rem;
          font-size: 0.8rem;
          opacity: 0.6;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
