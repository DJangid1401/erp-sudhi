import React from "react";
import { PackageCheck } from "lucide-react";

export default function InTransitTab() {
  return (
    <div className="rounded-xl border border-emerald-200 bg-white p-5 space-y-2 shadow-sm">
      <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900">
        <PackageCheck className="h-4 w-4 text-emerald-600" /> Incoming Branch Transfers
      </div>
      <p className="text-xs text-slate-500">
        Receives sealed containers from <strong>Siona Plasto → Sudhi Impex</strong> and marks
        bags as <code>Received</code> for wholesale & retail billing.
      </p>
    </div>
  );
}
