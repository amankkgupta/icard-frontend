
"use client";

import { useState } from "react";
import { Check, LayoutGrid } from "lucide-react";
import VCard from "./VCard";
import type { CardTemplate } from "./VCard";
import type { UserDetails } from "./VCardForm";

const verticalTemplates: CardTemplate[] = [
  { id: 1, name: "Royal Blue", orientation: "vertical", background: "#172554", text: "#ffffff", accent: "#93c5fd", style: 1 },
  { id: 2, name: "Luxury Gold", orientation: "vertical", background: "#171717", text: "#facc75", accent: "#a67c38", style: 2 },
  { id: 3, name: "Minimal White", orientation: "vertical", background: "#ffffff", text: "#1e293b", accent: "#cbd5e1", style: 3 },
  { id: 4, name: "Emerald", orientation: "vertical", background: "#064e3b", text: "#ffffff", accent: "#6ee7b7", style: 4 },
  { id: 5, name: "Ocean", orientation: "vertical", background: "linear-gradient(145deg, #0369a1, #164e63)", text: "#ffffff", accent: "#67e8f9", style: 5 },
  { id: 6, name: "Sunset", orientation: "vertical", background: "linear-gradient(145deg, #be123c, #ea580c)", text: "#ffffff", accent: "#fdba74", style: 6 },
  { id: 7, name: "Purple", orientation: "vertical", background: "#581c87", text: "#ffffff", accent: "#d8b4fe", style: 7 },
  { id: 8, name: "Corporate", orientation: "vertical", background: "#e2e8f0", text: "#0f172a", accent: "#334155", style: 8 },
  { id: 9, name: "Rose", orientation: "vertical", background: "#fce7f3", text: "#831843", accent: "#db2777", style: 9 },
  { id: 10, name: "Midnight", orientation: "vertical", background: "#0f172a", text: "#ffffff", accent: "#38bdf8", style: 10 },
];

const horizontalTemplates: CardTemplate[] = [
  { id: 11, name: "Executive", orientation: "horizontal", background: "#172554", text: "#ffffff", accent: "#60a5fa", style: 1 },
  { id: 12, name: "Black Gold", orientation: "horizontal", background: "#171717", text: "#facc75", accent: "#a67c38", style: 2 },
  { id: 13, name: "Classic", orientation: "horizontal", background: "#ffffff", text: "#1e293b", accent: "#94a3b8", style: 3 },
  { id: 14, name: "Forest", orientation: "horizontal", background: "#064e3b", text: "#ffffff", accent: "#6ee7b7", style: 4 },
  { id: 15, name: "Aqua", orientation: "horizontal", background: "linear-gradient(120deg, #155e75, #0891b2)", text: "#ffffff", accent: "#67e8f9", style: 5 },
  { id: 16, name: "Crimson", orientation: "horizontal", background: "#881337", text: "#ffffff", accent: "#fda4af", style: 6 },
  { id: 17, name: "Lavender", orientation: "horizontal", background: "#ede9fe", text: "#581c87", accent: "#a78bfa", style: 7 },
  { id: 18, name: "Modern Slate", orientation: "horizontal", background: "#334155", text: "#ffffff", accent: "#94a3b8", style: 8 },
  { id: 19, name: "Peach", orientation: "horizontal", background: "#ffedd5", text: "#7c2d12", accent: "#fb923c", style: 9 },
  { id: 20, name: "Dark Tech", orientation: "horizontal", background: "#0f172a", text: "#ffffff", accent: "#22d3ee", style: 10 },
];

interface DesignGalleryProps {
  details: UserDetails;
}

export default function DesignGallery({
  details,
}: DesignGalleryProps) {
  const [filter, setFilter] = useState<
    "all" | "vertical" | "horizontal"
  >("all");

  const [selectedCards, setSelectedCards] = useState<number[]>([]);

  const toggleSelection = (id: number) => {
    setSelectedCards((prev) =>
      prev.includes(id)
        ? prev.filter((cardId) => cardId !== id)
        : [...prev, id]
    );
  };

  const renderCards = (templates: CardTemplate[]) => {
    return templates.map((template) => {
      const isSelected = selectedCards.includes(template.id);

      return (
        <div
          key={template.id}
          className={`template-item ${isSelected ? "selected" : ""}`}
        >
          <VCard details={details} template={template} />

          <div className="template-bottom">
            <div>
              <h3>{template.name}</h3>
              <p>Design {template.id}</p>
            </div>

            <button
              type="button"
              aria-pressed={isSelected}
              className={`select-card-button ${isSelected ? "active" : ""}`}
              onClick={() => toggleSelection(template.id)}
            >
              {isSelected ? (
                <>
                  <Check size={16} />
                  Selected
                </>
              ) : (
                "Select"
              )}
            </button>
          </div>
        </div>
      );
    });
  };

  return (
    <section className="design-gallery" id="designs">
      <div className="gallery-heading">
        <LayoutGrid size={32} />
        <h2>Choose Your Card Design</h2>
        <p>Explore 20 personalized designs created for you.</p>
      </div>

      <div className="gallery-filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All Designs (20)
        </button>

        <button
          className={filter === "vertical" ? "active" : ""}
          onClick={() => setFilter("vertical")}
        >
          Vertical (10)
        </button>

        <button
          className={filter === "horizontal" ? "active" : ""}
          onClick={() => setFilter("horizontal")}
        >
          Horizontal (10)
        </button>
      </div>

      <p className="selection-count" aria-live="polite">
        {selectedCards.length} of 20 designs selected
      </p>

      {(filter === "all" || filter === "vertical") && (
        <div className="gallery-section">
          <h2>Vertical Designs</h2>
          <div className="vertical-grid">
            {renderCards(verticalTemplates)}
          </div>
        </div>
      )}

      {(filter === "all" || filter === "horizontal") && (
        <div className="gallery-section">
          <h2>Horizontal Designs</h2>
          <div className="horizontal-grid">
            {renderCards(horizontalTemplates)}
          </div>
        </div>
      )}
    </section>
  );
}
