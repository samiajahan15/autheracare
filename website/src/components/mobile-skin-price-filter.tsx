"use client";

import { useId } from "react";
import { ChevronDown } from "lucide-react";
import PriceFilter from "./price-filter";
import { skinTypes, type SkinType } from "@/lib/catalog/skin-types";

export default function MobileSkinPriceFilter({ selected, maximum, active, onSelect, onApply, onReset }: {
  selected: SkinType[]; maximum: number; active: boolean;
  onSelect: (values: SkinType[]) => void;
  onApply: (range: [number, number]) => void; onReset: () => void;
}) {
  const id = useId();
  function choose(type?: SkinType) { onSelect(type ? [type] : []); onReset(); }
  return <div className="mobile-skin-price-filter" aria-label="Skin type and pricing filters">
    <div className="mobile-skin-filter-heading"><strong>Shop by skin type</strong><button type="button" onClick={() => choose()} aria-pressed={!selected.length}>All products</button></div>
    {skinTypes.map(type => {
      const open = selected.includes(type);
      return <div className="mobile-skin-option" key={type}>
        <button type="button" className="mobile-skin-toggle" aria-expanded={open} aria-controls={id + type} onClick={() => choose(open ? undefined : type)}><span>{type} skin</span><ChevronDown size={17}/></button>
        {open && <div id={id + type} className="mobile-skin-pricing"><PriceFilter key={type + maximum} maximum={maximum} active={active} onApply={onApply} onReset={onReset}/></div>}
      </div>;
    })}
  </div>;
}
