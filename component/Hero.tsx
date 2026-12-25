
"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

export default function Hero() {
  return (
    <section className="landing-hero" id="home">
      <div className="landing-hero-container">
        {/* Hero Content */}
        <div className="landing-hero-content">
          <h1>
            Your Identity.
            <br />
            Your Style.
            <br />
            <span>Your Smart Card.</span>
          </h1>

          <p>
            Create personalized digital identity cards that
            represent who you are. Choose from 20 unique
            designs, add your professional details and share
            your information with a single QR scan.
          </p>

          <div className="landing-hero-actions">
            <Link href="/create" className="landing-primary-btn">
              Create Your V-Card
              <ArrowRight size={20} />
            </Link>

            <a
              href="#features"
              className="landing-secondary-btn"
            >
              Explore Features
            </a>
          </div>

          <div className="landing-hero-benefits">
            <span>
              <CheckCircle2 size={18} />
              Easy to create
            </span>

            <span>
              <CheckCircle2 size={18} />
              Smart QR codes
            </span>

            <span>
              <CheckCircle2 size={18} />
              ₹10 per card
            </span>
          </div>
        </div>

        {/* Sample Card Showcase */}
        <div className="landing-showcase">
          <div className="landing-glow" />

          {/* Vertical Card */}
          <div className="landing-demo-vertical">
            <div className="landing-demo-avatar">
              AS
            </div>

            <h3>Aarav Sharma</h3>

            <p className="landing-demo-role">
              <GraduationCap size={16} />
              Student
            </p>

            <div className="landing-demo-divider" />

            <div className="landing-demo-details">
              <p>
                <Mail size={14} />
                aarav@example.com
              </p>

              <p>ABC University</p>
              <p>B.Tech · 3rd Year</p>
            </div>

            <div className="landing-demo-qr">
              <QRCodeSVG
                value={
                  "Name: Aarav Sharma\nDepartment: Student\nEmail: aarav@example.com"
                }
                size={85}
                marginSize={4}
              />
            </div>

            <small>Scan Me</small>
          </div>

          {/* Horizontal Card */}
          <div className="landing-demo-horizontal">
            <div className="landing-demo-avatar">
              PM
            </div>

            <div className="landing-demo-horizontal-content">
              <h3>Priya Mehta</h3>

              <p className="landing-demo-role">
                <BriefcaseBusiness size={14} />
                Engineer
              </p>

              <div className="landing-demo-divider" />

              <p>Software Developer</p>
              <p>ABC Technologies</p>
              <p>priya@example.com</p>
            </div>

            <div className="landing-demo-qr">
              <QRCodeSVG
                value={
                  "Name: Priya Mehta\nDepartment: Engineer\nEmail: priya@example.com"
                }
                size={70}
                marginSize={4}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Product Highlights */}
      <div className="landing-stats">
        <div>
          <strong>20</strong>
          <span>Unique Designs</span>
        </div>

        <div>
          <strong>10</strong>
          <span>Departments</span>
        </div>

        <div>
          <strong>₹10</strong>
          <span>Per Card</span>
        </div>

        <div>
          <strong>2</strong>
          <span>Card Orientations</span>
        </div>
      </div>
    </section>
  );
}
