"use client";

import { useEffect, useId, useRef, useState } from "react";
import { SlidersHorizontal, UserRound, X } from "lucide-react";
import PriceFilter from "./price-filter";
import SkinTypeFilter from "./skin-type-filter";
import type { SkinType } from "@/lib/catalog/skin-types";

export default function MobileSkinPriceFilter({ selected, maximum, active, onSelect, onApply, onReset }: {
  selected: SkinType[]; maximum: number; active: boolean;
  onSelect: (values: SkinType[]) => void;
  onApply: (range: [number, number]) => void; onReset: () => void;
}) {
  const [panel, setPanel] = useState<"price" | "skin" | null>(null);
  const id = useId();
  const priceButton = useRef<HTMLButtonElement>(null);
  const skinButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  function close() {
    setPanel(null);
    (panel === "price" ? priceButton : skinButton).current?.focus();
  }
  useEffect(() => {
    if (!panel) return;
    closeButton.current?.focus();
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPanel(null);
        (panel === "price" ? priceButton : skinButton).current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [panel]);
  return <div className="mobile-skin-price-filter" aria-label="Product filters">
    {panel && <>
      <button className="mobile-filter-backdrop" type="button" aria-label="Close filters" onClick={close}/>
      <section className="mobile-filter-panel mobile-skin-pricing" id={id} aria-label={panel === "price" ? "Pricing filters" : "Skin type filters"}>
        <button ref={closeButton} className="mobile-filter-close" type="button" aria-label="Close filter panel" onClick={close}><X size={20}/></button>
        {panel === "price" ? <PriceFilter key={maximum} maximum={maximum} active={active} onApply={range => { onApply(range); close(); }} onReset={onReset}/> : <>
          <SkinTypeFilter selected={selected} onChange={onSelect}/>
          <button type="button" className="mobile-filter-done" onClick={close}>Show products</button>
        </>}
      </section>
    </>}
    <div className="mobile-filter-bar" aria-label="Filter controls">
      <button ref={priceButton} type="button" aria-expanded={panel === "price"} aria-controls={panel === "price" ? id : undefined} onClick={() => setPanel(panel === "price" ? null : "price")}><SlidersHorizontal size={18}/><span>Pricing</span>{active && <span className="mobile-filter-dot" aria-label="Price filter applied"/>}</button>
      <button ref={skinButton} type="button" aria-expanded={panel === "skin"} aria-controls={panel === "skin" ? id : undefined} onClick={() => setPanel(panel === "skin" ? null : "skin")}><UserRound size={18}/><span>Skin Type</span>{selected.length > 0 && <span className="mobile-filter-count">{selected.length}</span>}</button>
    </div>
  </div>;
}
