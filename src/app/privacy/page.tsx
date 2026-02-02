"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

const PrivacyPage = () => {
  const { t } = useLanguage();

  return (
    <div className="legal-container glass">
      <h1>{t("nav.privacy")}</h1>
      <div className="content">
        <p>{t("legal.privacyContent")}</p>
        <p>Email: support@luminapath.com</p>
      </div>

      <style jsx>{`
        .legal-container {
          max-width: 800px;
          margin: 60px auto;
          padding: 60px 40px;
          border-radius: 32px;
          border: 1px solid var(--border);
          color: var(--foreground);
        }
        h1 {
          font-size: 2.5rem;
          margin-bottom: 2rem;
          color: var(--primary);
          font-weight: 800;
        }
        .content {
          line-height: 1.8;
          font-size: 1.1rem;
          color: var(--secondary);
        }
        p {
          margin-bottom: 1.5rem;
        }
      `}</style>
    </div>
  );
};

export default PrivacyPage;
