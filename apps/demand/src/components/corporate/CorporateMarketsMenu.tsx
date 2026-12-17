"use client";

import Link from "@/components/corporate/LocalizedSiteLink";
import { useId, useRef, useState } from "react";

export function CorporateMarketsMenu() {
  const menuId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const mouseActivation = useRef(false);
  const [open, setOpen] = useState(false);

  return (
    <div
      className="corp-nav-dropdown"
      data-open={open}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && !event.currentTarget.contains(document.activeElement)) setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        event.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="corp-markets-trigger"
        aria-expanded={open}
        aria-controls={menuId}
        onPointerDown={(event) => {
          mouseActivation.current = event.pointerType === "mouse";
          if (mouseActivation.current) event.preventDefault();
        }}
        onClick={(event) => {
          if (event.detail === 0 || !mouseActivation.current) setOpen((value) => !value);
        }}
      >
        Markets <span aria-hidden="true">+</span>
      </button>
      <div className="corp-nav-dropdown-menu" id={menuId} hidden={!open}>
        <Link href="/saudi-gcc" onClick={() => setOpen(false)}>Saudi Arabia &amp; GCC</Link>
        <Link href="/europe" onClick={() => setOpen(false)}>Europe</Link>
        <Link href="/japan" onClick={() => setOpen(false)}>Japan</Link>
      </div>
    </div>
  );
}
