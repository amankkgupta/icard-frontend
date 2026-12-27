"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Heart, LogOut, ShoppingBag, UserRound } from "lucide-react";
import { logout } from "../app/signin/actions";
import { useSelectedCards } from "./SelectedCardsContext";

const links = [
  { label: "My Profile", href: "/account", icon: UserRound },
  { label: "Orders", href: "/account#orders", icon: ShoppingBag },
  { label: "Favorites", href: "/selected-cards", icon: Heart },
];

export default function ProfileMenu() {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const triggerRef = useRef<HTMLElement>(null);
  const { clearSelection } = useSelectedCards();

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      const menu = menuRef.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  return (
    <details
      ref={menuRef}
      className="landing-profile-menu"
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          triggerRef.current?.focus();
        }
      }}
    >
      <summary ref={triggerRef} className="landing-profile" aria-label="Profile menu">
        <UserRound size={22} aria-hidden="true" />
      </summary>
      <nav className="landing-profile-panel" aria-label="Account">
        {links.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="landing-profile-item"
            onClick={() => {
              if (menuRef.current) menuRef.current.open = false;
            }}
          >
            <Icon size={17} aria-hidden="true" />
            {label}
          </Link>
        ))}
        <form className="landing-logout-form" action={logout} onSubmit={clearSelection}>
          <button type="submit" className="landing-profile-item">
            <LogOut size={17} aria-hidden="true" />
            Logout
          </button>
        </form>
      </nav>
    </details>
  );
}
