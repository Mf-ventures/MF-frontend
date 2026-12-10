import { useEffect, useMemo, useRef, useState } from "react";
import type { Equipment } from "@/dashboard/types";

interface EquipmentPickerProps {
  equipment: Equipment[];
  value: string;
  onChange: (equipmentId: string) => void;
  loading?: boolean;
  disabled?: boolean;
}

/**
 * Searchable equipment picker that lists candidates as aligned rows
 * (Equipment, Site, Registration, Model) instead of a native <select>.
 *
 * A native <select>'s options can only ever be plain text, which isn't
 * enough to tell apart equipment that shares the same name and site — e.g.
 * several "Forklift · Escravos" units are indistinguishable in a plain
 * dropdown. This shows the distinguishing fields side by side instead, with
 * live search across all of them.
 */
export function EquipmentPicker({
  equipment,
  value,
  onChange,
  loading,
  disabled,
}: EquipmentPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = equipment.find((eq) => eq.id === value) ?? null;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return equipment;
    return equipment.filter((eq) =>
      [
        eq.name,
        eq.assignedSite ?? "",
        eq.registrationNumber,
        eq.modelName ?? "",
        eq.serialNumber ?? "",
      ].some((field) => field.toLowerCase().includes(q)),
    );
  }, [equipment, query]);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(e: MouseEvent) {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function selectEquipment(eq: Equipment) {
    onChange(eq.id);
    setQuery("");
    setOpen(false);
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        disabled={disabled || loading}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-2 rounded-md border border-black/10 bg-white px-3 py-2.5 text-left text-sm text-ink focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 disabled:opacity-60"
      >
        <span className={`truncate ${selected ? "text-ink" : "text-muted"}`}>
          {loading
            ? "Loading equipment…"
            : selected
              ? `${selected.name}${selected.assignedSite ? ` · ${selected.assignedSite}` : ""} · Reg ${selected.registrationNumber}`
              : "Select equipment"}
        </span>
        <ChevronIcon open={open} />
      </button>

      {open && (
        <div className="absolute z-30 mt-1 w-full rounded-md border border-black/10 bg-white shadow-lg sm:min-w-[520px]">
          <div className="border-b border-black/5 p-2">
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, site, registration or model…"
              className="w-full rounded-md border border-black/10 px-3 py-2 text-sm text-ink focus:border-brand-blue focus:outline-none"
            />
          </div>

          <div
            role="listbox"
            className="hidden grid-cols-4 gap-2 border-b border-black/5 bg-surface/60 px-3 py-2 text-xs font-semibold tracking-wide text-muted uppercase sm:grid"
          >
            <span>Equipment</span>
            <span>Site</span>
            <span>Registration</span>
            <span>Model</span>
          </div>

          <div className="max-h-72 overflow-y-auto">
            {filtered.length === 0 ? (
              <p className="px-3 py-4 text-sm text-muted">
                No equipment matches your search.
              </p>
            ) : (
              filtered.map((eq) => (
                <button
                  key={eq.id}
                  type="button"
                  onClick={() => selectEquipment(eq)}
                  className={`flex w-full flex-wrap items-baseline gap-x-2 gap-y-0.5 border-b border-black/5 px-3 py-2.5 text-left transition-colors last:border-b-0 hover:bg-surface sm:grid sm:grid-cols-4 sm:flex-nowrap sm:items-center sm:gap-2 ${
                    eq.id === value
                      ? "bg-brand-blue/5 text-brand-blue"
                      : "text-ink"
                  }`}
                >
                  <span className="w-full truncate text-sm font-semibold sm:w-auto sm:font-medium">
                    {eq.name}
                  </span>
                  <span className="truncate text-xs text-muted sm:text-sm">
                    {eq.assignedSite ?? "—"}
                  </span>
                  <span className="truncate text-xs text-muted sm:text-sm">
                    {eq.registrationNumber}
                  </span>
                  <span className="truncate text-xs text-muted sm:text-sm">
                    {eq.modelName ?? "—"}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`}
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
