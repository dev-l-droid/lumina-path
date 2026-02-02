"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="home-container">
      <main className="main-content">
        <div className="hero">
          <h1 className="title">{t("home.welcome")}</h1>
          <p className="subtitle">{t("home.subtitle")}</p>
        </div>

        <div className="features">
          <Link href="/tarot" className="feature-link">
            <div className="feature-card">
              <h2>{t("nav.tarot")}</h2>
              <p>{t("home.tarotDesc")}</p>
            </div>
          </Link>
          <Link href="/fortune-cookie" className="feature-link">
            <div className="feature-card">
              <h2>{t("nav.fortuneCookie")}</h2>
              <p>{t("home.fortuneCookieDesc")}</p>
            </div>
          </Link>
        </div>
      </main>

      <style jsx>{`
        .home-container {
          min-height: calc(100vh - 72px);
          display: flex;
          flex-direction: column;
          align-items: center;
          background: var(--background);
          color: var(--foreground);
          padding: 6rem 24px;
          position: relative;
        }
        .home-container::before {
          content: "✨";
          position: absolute;
          top: 10%;
          left: 15%;
          font-size: 1.5rem;
          opacity: 0.3;
          animation: float 6s infinite ease-in-out;
        }
        .home-container::after {
          content: "✨";
          position: absolute;
          bottom: 20%;
          right: 15%;
          font-size: 1.2rem;
          opacity: 0.2;
          animation: float 8s infinite ease-in-out reverse;
        }
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .main-content {
          max-width: 1100px;
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 8rem;
          z-index: 1;
        }
        .hero {
          text-align: center;
        }
        .title {
          font-size: 4.5rem;
          margin-bottom: 2rem;
          color: var(--foreground);
          font-weight: 900;
          letter-spacing: -0.04em;
          line-height: 1.1;
          background: linear-gradient(
            to bottom,
            var(--foreground),
            var(--primary)
          );
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .subtitle {
          font-size: 1.6rem;
          color: var(--secondary);
          max-width: 700px;
          margin: 0 auto;
          line-height: 1.6;
          font-weight: 500;
        }
        .features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
          gap: 3rem;
        }
        .feature-link {
          text-decoration: none;
          color: inherit;
          display: block;
        }
        .feature-card {
          padding: 4rem 3rem;
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(10px);
          border-radius: 32px;
          border: 1px solid var(--border);
          text-align: left;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          cursor: pointer;
          box-shadow: var(--soft-shadow);
          position: relative;
          overflow: hidden;
        }
        .feature-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: var(--mystic-gradient);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .feature-card:hover {
          border-color: var(--primary-light);
          background: rgba(255, 255, 255, 0.9);
          transform: translateY(-12px) scale(1.02);
          box-shadow: 0 30px 60px -15px rgba(109, 40, 217, 0.15);
        }
        .feature-card:hover::before {
          opacity: 1;
        }
        .feature-card h2 {
          font-size: 1.8rem;
          margin-bottom: 1.25rem;
          color: var(--primary);
          font-weight: 800;
        }
        .feature-card p {
          color: var(--foreground);
          line-height: 1.7;
          font-size: 1.15rem;
          opacity: 0.8;
        }
        @media (max-width: 768px) {
          .title {
            font-size: 3rem;
          }
          .subtitle {
            font-size: 1.25rem;
          }
          .main-content {
            gap: 4rem;
          }
        }
      `}</style>
    </div>
  );
}
