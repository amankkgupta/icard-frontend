
"use client";

import { useState, useEffect } from "react";
import { CreditCard, Sparkles, Layers } from "lucide-react";
import VCardForm from "../../component/VCardForm";
import type { UserDetails } from "../../component/VCardForm";
import DesignGallery from "../../component/DesignGallery";

export default function Home() {
  const [userDetails, setUserDetails] =
    useState<UserDetails | null>(null);

  const handleViewDesigns = (details: UserDetails) => {
    setUserDetails(details);
  };

  useEffect(() => {
    if (userDetails) {
      document.getElementById("designs")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [userDetails]);

  return (
    <main>
      <nav className="navbar">
        <div className="brand">
          <CreditCard size={30} />
          <span>VCard Studio</span>
        </div>

        <span className="nav-text">Design Your Identity</span>
      </nav>

      <section className="hero-section">
        <div className="hero-badge">
          <Sparkles size={16} />
          Professional Card Generator
        </div>

        <h1>
          Create Your Perfect <span>V-Card</span>
        </h1>

        <p>
          Enter your details, upload your picture and explore
          20 beautifully crafted card designs.
        </p>

        <div className="template-info">
          <Layers size={18} />
          10 Vertical Designs · 10 Horizontal Designs
        </div>
      </section>

      <section className="form-section">
        <VCardForm onSubmit={handleViewDesigns} />
      </section>

      {userDetails && <DesignGallery details={userDetails} />}

      <footer className="footer">
        © 2026 VCard Studio. All rights reserved.
      </footer>
    </main>
  );
}
