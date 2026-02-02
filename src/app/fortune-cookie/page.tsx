"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

const FortuneCookiePage = () => {
  const { t } = useLanguage();

  return (
    <div className="page-container">
      <h1>{t("nav.fortuneCookie")}</h1>
      <p>{t("common.comingSoon")}</p>

      <style jsx>{`
        .page-container {
          min-height: calc(100vh - 72px);
          padding: 120px 24px;
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
          color: var(--foreground);
          background-image: radial-gradient(
            circle at center,
            rgba(167, 139, 250, 0.1) 0%,
            transparent 70%
          );
        }
        h1 {
          font-size: 4rem;
          margin-bottom: 2rem;
          font-weight: 900;
          color: var(--primary);
          letter-spacing: -0.04em;
        }
        p {
          color: var(--secondary);
          font-size: 1.5rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
      `}</style>
    </div>
  );
};

export default FortuneCookiePage;
