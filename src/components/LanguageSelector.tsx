"use client";

import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { SUPPORTED_LANGUAGES, LanguageCode } from "@/constants/languages";

const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const getLocalizedName = (code: string) => {
    if (code === "en") return "English";
    try {
      const displayNames = new Intl.DisplayNames([navigator.language], {
        type: "language",
      });
      const localized = displayNames.of(code);
      return localized
        ? localized.charAt(0).toUpperCase() + localized.slice(1)
        : code;
    } catch (e) {
      return SUPPORTED_LANGUAGES.find((l) => l.code === code)?.name || code;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    setIsOpen(false);
  };

  const currentLanguageName = getLocalizedName(language);

  return (
    <div className="language-selector" ref={dropdownRef}>
      <div
        className={`selector-trigger ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{currentLanguageName}</span>
        <svg
          className={`arrow-icon ${isOpen ? "open" : ""}`}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>

      {isOpen && (
        <div className="dropdown-menu glass">
          <div className="dropdown-scroll">
            {SUPPORTED_LANGUAGES.map((lang) => (
              <div
                key={lang.code}
                className={`dropdown-item ${language === lang.code ? "selected" : ""}`}
                onClick={() => handleSelect(lang.code as LanguageCode)}
              >
                {getLocalizedName(lang.code)}
              </div>
            ))}
          </div>
        </div>
      )}

      <style jsx>{`
        .language-selector {
          position: relative;
          width: 160px;
          user-select: none;
        }

        .selector-trigger {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 40px;
          padding: 0 16px;
          background: white;
          border: 1px solid var(--border);
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 700;
          color: var(--primary);
          position: relative;
        }

        .selector-trigger:hover,
        .selector-trigger.active {
          border-color: var(--primary-light);
          box-shadow: 0 0 15px rgba(109, 40, 217, 0.1);
        }

        .selector-trigger span {
          text-align: center;
          font-size: 0.95rem;
        }

        .arrow-icon {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          width: 16px;
          height: 16px;
          transition: transform 0.3s ease;
          color: var(--primary-light);
          pointer-events: none;
        }

        .arrow-icon.open {
          transform: translateY(-50%) rotate(180deg);
        }

        .dropdown-menu {
          position: absolute;
          top: calc(100% + 8px);
          left: 0;
          right: 0;
          max-height: 300px;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border);
          border-radius: 16px;
          overflow: hidden;
          z-index: 2000;
          box-shadow: 0 10px 40px rgba(109, 40, 217, 0.15);
          animation: slideDown 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .dropdown-scroll {
          max-height: 290px;
          overflow-y: auto;
          padding: 8px;
        }

        .dropdown-scroll::-webkit-scrollbar {
          width: 4px;
        }
        .dropdown-scroll::-webkit-scrollbar-thumb {
          background: var(--border);
          border-radius: 2px;
        }

        .dropdown-item {
          padding: 10px 12px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: center;
          font-weight: 600;
          color: var(--foreground);
          font-size: 0.9rem;
        }

        .dropdown-item:hover {
          background: rgba(109, 40, 217, 0.05);
          color: var(--primary);
        }

        .dropdown-item.selected {
          background: var(--primary);
          color: white;
        }
      `}</style>
    </div>
  );
};

export default LanguageSelector;
