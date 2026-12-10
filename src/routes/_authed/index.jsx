import React from "react";
import { Building2, PackageCheck, ShoppingBag } from "lucide-react";
import { COMPANIES, COMPANY_BADGE } from "@/components/erp/companyTheme";

const OPS = {
  "Sudhi Impex": { orders: "29 EXIM Lots" },
};

export default function DashboardPage({ onNavigate }) {
  const sudhi = COMPANIES[0];
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 rounded-xl border-l-4 border-emerald-600 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
            Dedicated Import & Trading Workspace
          </span>
          <div className="mt-0.5 flex items-center gap-2.5">
            <h2 className="text-xl font-bold text-slate-900">{sudhi.name}</h2>
            <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${COMPANY_BADGE["Sudhi Impex"]}`}>
              {sudhi.sector}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Goregaon Branch · {sudhi.location} · Active Counter Billing & EXIM Lots
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate?.("Sales")}
          className="shrink-0 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
        >
          Open Sales & Billing →
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <ShoppingBag className="h-4 w-4 text-emerald-600" /> EXIM Volume
          </div>
          <div className="mt-2 text-xl font-bold text-slate-900">{OPS["Sudhi Impex"].orders}</div>
          <p className="mt-1 text-xs text-slate-500">Import, export & wholesale billing</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <PackageCheck className="h-4 w-4 text-emerald-600" /> Received Stock
          </div>
          <div className="mt-2 text-xl font-bold text-slate-900">Siona → Sudhi</div>
          <p className="mt-1 text-xs text-slate-500">FIFO deduction from Received bags</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Building2 className="h-4 w-4 text-emerald-600" /> Branch Location
          </div>
          <div className="mt-2 text-xl font-bold text-slate-900">Goregaon, Mumbai</div>
          <p className="mt-1 text-xs text-slate-500">RetailCustomer DB & 90d rate memory</p>
        </div>
      </div>
    </div>
  );
}
