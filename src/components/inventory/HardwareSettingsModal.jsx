import React from "react";
import { MapPin } from "lucide-react";

export const SUDHI_BRANCH_LOCATIONS = [
  { value: "Goregaon", label: "Goregaon (Sudhi Impex & Vilaano)" },
];

export default function HardwareSettingsModal() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 shadow-sm">
      <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900">
        <MapPin className="h-4 w-4 text-emerald-600" /> Branch & Scanner Location
      </div>
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
        {SUDHI_BRANCH_LOCATIONS[0].label}
      </div>
    </div>
  );
}
