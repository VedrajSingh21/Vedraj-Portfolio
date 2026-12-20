import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-rust/15 bg-cream px-6 py-8 text-center text-sm text-rust">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 sm:flex-row">
        <p className="font-medium text-chocolate">
          Vedraj Singh — BCA Student · Aspiring Software &amp; Applied AI Developer
        </p>
        <p className="font-hand text-lg text-terracotta">
          Build. Learn. Repeat. · 2026
        </p>
      </div>
    </footer>
  );
};
