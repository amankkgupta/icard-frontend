
"use client";

import {
  Mail,
  UserRound,
  CalendarDays,
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  IdCard,
  BookOpen,
  BadgeCheck,
} from "lucide-react";

import { QRCodeSVG } from "qrcode.react";
import type { UserDetails } from "./VCardForm";

export interface CardTemplate {
  id: number;
  name: string;
  orientation: "vertical" | "horizontal";
  background: string;
  text: string;
  accent: string;
  style: number;
}

interface VCardProps {
  details: UserDetails;
  template: CardTemplate;
}

// Select icons for department-specific fields
function getFieldIcon(fieldName: string) {
  const field = fieldName.toLowerCase();

  if (
    field.includes("company") ||
    field.includes("organization") ||
    field.includes("gym") ||
    field.includes("hospital") ||
    field.includes("clinic") ||
    field.includes("business") ||
    field.includes("firm") ||
    field.includes("studio")
  ) {
    return Building2;
  }

  if (
    field.includes("school") ||
    field.includes("college") ||
    field.includes("course")
  ) {
    return GraduationCap;
  }

  if (
    field.includes(" id") ||
    field.includes("roll number") ||
    field.includes("registration")
  ) {
    return IdCard;
  }

  if (
    field.includes("subject") ||
    field.includes("branch") ||
    field.includes("specialization")
  ) {
    return BookOpen;
  }

  if (field.includes("year")) {
    return CalendarDays;
  }

  if (
    field.includes("designation") ||
    field.includes("role") ||
    field.includes("profession")
  ) {
    return BadgeCheck;
  }

  return BriefcaseBusiness;
}

export default function VCard({
  details,
  template,
}: VCardProps) {
  // Get department-specific details
  const additionalFields = Object.entries(
    details.additionalDetails || {}
  ).filter(([, value]) => value.trim() !== "");

  // Generate QR code data
  const qrData = [
    `Name: ${details.name}`,
    `Email: ${details.email}`,
    `Age: ${details.age}`,
    `Gender: ${details.gender}`,
    `Department: ${details.department}`,

    ...additionalFields.map(
      ([field, value]) => `${field}: ${value}`
    ),
  ].join("\n");

  return (
    <div
      className={`generated-card ${template.orientation} design-${template.style}`}
      style={{
        background: template.background,
        color: template.text,
        borderColor: template.accent,
      }}
    >
      {/* Card Decoration */}
      <div
        className="card-decoration"
        style={{
          background: template.accent,
        }}
      />

      {/* Profile Picture */}
      <div className="card-profile">
        <img
          src={details.image}
          alt={details.name}
          className="card-photo"
          style={{
            borderColor: template.accent,
          }}
        />
      </div>

      {/* Card Content */}
      <div className="card-content">
        <h2>{details.name}</h2>

        <div
          className="card-divider"
          style={{
            background: template.accent,
          }}
        />

        <div className="card-details-layout">
          <div className="card-information">
            {/* Email */}
            <p>
              <Mail size={15} />
              <span>{details.email}</span>
            </p>

            {/* Age */}
            <p>
              <CalendarDays size={15} />
              <span>Age: {details.age}</span>
            </p>

            {/* Gender */}
            <p>
              <UserRound size={15} />
              <span>{details.gender}</span>
            </p>

            {/* Department */}
            <p>
              <BriefcaseBusiness size={15} />
              <span>{details.department}</span>
            </p>

            {/* Additional Department Details */}
            {additionalFields.length > 0 && (
              <div className="card-additional-details">
                <div
                  className="additional-divider"
                  style={{
                    background: template.accent,
                  }}
                />

                {additionalFields.map(
                  ([field, value]) => {
                    const FieldIcon =
                      getFieldIcon(field);

                    return (
                      <div
                        className="additional-detail"
                        key={field}
                      >
                        <FieldIcon size={14} />

                        <div className="additional-detail-text">
                          <span className="additional-detail-label">
                            {field}
                          </span>

                          <span className="additional-detail-value">
                            {value}
                          </span>
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            )}
          </div>

          {/* Dynamic QR Code */}
          <div className="card-qr">
            <div className="qr-container">
              <QRCodeSVG
                value={qrData}
                size={144}
                bgColor="#ffffff"
                fgColor="#000000"
                level="M"
                marginSize={4}
                title={`Scan to view ${details.name}'s details`}
              />
            </div>

            <span className="qr-label">
              Scan Me
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
