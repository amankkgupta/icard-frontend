<<<<<<< HEAD

import Link from "next/link";
import {
  Palette,
  QrCode,
  BriefcaseBusiness,
  Wallet,
  Smartphone,
  UserRound,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Navbar from "../component/Navbar";
import Hero from "../component/Hero";
import "./landing.css";

const features = [
  {
    icon: Palette,
    title: "20 Unique Designs",
    description:
      "Choose from 10 vertical and 10 horizontal personalized card designs.",
  },
  {
    icon: QrCode,
    title: "Smart QR Codes",
    description:
      "Share your personal and professional information through a single scan.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Department-Based Cards",
    description:
      "Get customized fields based on your profession or department.",
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    description:
      "Our planned pricing is just ₹10 per selected card.",
  },
  {
    icon: Smartphone,
    title: "Responsive Experience",
    description:
      "Create and preview your cards on mobile, tablet or desktop.",
  },
  {
    icon: UserRound,
    title: "Personalized Identity",
    description:
      "Make every card your own with your profile picture and personal details.",
  },
];

const steps = [
  {
    number: "01",
    title: "Enter Your Details",
    description:
      "Upload your photo, fill in your information and select your department.",
  },
  {
    number: "02",
    title: "Explore Designs",
    description:
      "Preview 20 personalized cards with automatically generated QR codes.",
  },
  {
    number: "03",
    title: "Choose Your Favorites",
    description:
      "Select the vertical or horizontal designs that best represent you.",
  },
];

export default function Home() {
  return (
    <div className="landing-page">
      <Navbar />

      <main>
        <Hero />

        {/* Features */}
        <section className="landing-section" id="features">
          <div className="landing-section-heading">
            <h2>Everything You Need to Stand Out</h2>

            <p>
              Create a digital identity that reflects your
              personality and profession.
            </p>
          </div>

          <div className="landing-feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="landing-feature-card"
                >
                  <div className="landing-feature-icon">
                    <Icon size={26} />
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="landing-why-section" id="why-us">
          <div className="landing-section-heading">
            <h2>More Than Just a Card</h2>

            <p>
              Different professions need different identities.
              Your card should reflect yours.
            </p>
          </div>

          <div className="landing-why-grid">
            {[
              "Dynamic fields for 10 professional categories",
              "Personalized vertical and horizontal designs",
              "QR codes containing your submitted details",
              "Create multiple designs from a single form",
              "Preview and select your favorite cards",
              "Simple pay-per-card pricing model",
            ].map((benefit) => (
              <div
                key={benefit}
                className="landing-why-item"
              >
                <CheckCircle2 size={23} />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="landing-section" id="how-it-works">
          <div className="landing-section-heading">
            <h2>Three Simple Steps</h2>
            <p>Create your personalized identity card in minutes.</p>
          </div>

          <div className="landing-steps-grid">
            {steps.map((step) => (
              <article
                key={step.number}
                className="landing-step-card"
              >
                <div className="landing-step-number">
                  {step.number}
                </div>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section className="landing-pricing-section" id="pricing">
          <div className="landing-section-heading">
            <h2>Simple, Affordable Pricing</h2>

            <p>
              Explore your designs before choosing your
              favorites.
            </p>
          </div>

          <div className="landing-pricing-card">
            <h3>Pay Per Card</h3>

            <div className="landing-price">
              ₹10 <span>/ card</span>
            </div>

            <ul>
              <li>
                <CheckCircle2 size={18} />
                Personalized card design
              </li>

              <li>
                <CheckCircle2 size={18} />
                Profile picture and personal details
              </li>

              <li>
                <CheckCircle2 size={18} />
                Department-specific information
              </li>

              <li>
                <CheckCircle2 size={18} />
                Dynamic QR code
              </li>
            </ul>

            <Link href="/create" className="landing-primary-btn">
              Explore Card Designs
              <ArrowRight size={18} />
            </Link>

            <p className="landing-pricing-note">
              Card previews are available now.
              Purchasing will be available soon.
            </p>
          </div>
        </section>

        {/* Final CTA */}
        <section className="landing-final-cta">
          <h2>Ready to Create Your Own Identity?</h2>

          <p>
            Take the first step towards creating your
            personalized V-Card.
          </p>

          <Link href="/create" className="landing-white-btn">
            Create Your V-Card
            <ArrowRight size={20} />
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="landing-footer">
        <div>
          <h3>VCard.</h3>
          <p>Your Identity. Your Style.</p>
        </div>

        <p>© 2026 VCard. All rights reserved.</p>
      </footer>
=======
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1>This is home page</h1>
      </main>
>>>>>>> origin/dev
    </div>
  );
}
