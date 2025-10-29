import React from "react";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10">
      <div className="container py-8 text-sm text-white/60 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} BlueMarket. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a className="hover:text-white" href="#">Datenschutz</a>
          <a className="hover:text-white" href="#">Impressum</a>
        </div>
      </div>
    </footer>
  );
}
