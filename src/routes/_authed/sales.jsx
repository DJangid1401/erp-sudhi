import React, { useState } from "react";
import { Plus, Receipt } from "lucide-react";
import { COMPANY_BADGE } from "@/components/erp/companyTheme";
import { calculateCounterSaleTotals } from "@/lib/server-fns";

export default function SalesPage() {
  const [customerName, setCustomerName] = useState("");
  const [paymentMode, setPaymentMode] = useState("Cash");
  const [qty, setQty] = useState(1);
  const [unitPrice, setUnitPrice] = useState(500);
  const [invoices, setInvoices] = useState([]);

  const handleCreateInvoice = (e) => {
    e.preventDefault();
    if (!customerName.trim()) return;
    const { grandTotal } = calculateCounterSaleTotals([{ sku: "SI-001", name: "EXIM Lot", qty, unitPrice }]);
    setInvoices((prev) => [
      { id: `INV-SUD-${Date.now().toString().slice(-4)}`, customerName: customerName.trim(), paymentMode, grandTotal },
      ...prev,
    ]);
    setCustomerName("");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-extrabold text-slate-900">Retail Sales & Counter Billing</h1>
            <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${COMPANY_BADGE["Sudhi Impex"]}`}>
              Sudhi Impex
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Quarterly Rate Memory (90d) • Split Payment (Cash + UPI) • Credit Cycle
          </p>
        </div>
      </div>

      <form onSubmit={handleCreateInvoice} className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-5">
        <input
          required
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Customer / Party Name"
          className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-emerald-500 sm:col-span-2"
        />
        <input
          type="number"
          min="1"
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
          placeholder="Qty"
          className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-emerald-500"
        />
        <select
          value={paymentMode}
          onChange={(e) => setPaymentMode(e.target.value)}
          className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold outline-none"
        >
          <option>Cash</option>
          <option>UPI</option>
          <option>Credit</option>
          <option>Split</option>
        </select>
        <button
          type="submit"
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 text-xs font-bold text-white hover:bg-emerald-700"
        >
          <Plus className="h-4 w-4" /> Create Bill
        </button>
      </form>

      {invoices.length > 0 && (
        <div className="space-y-2">
          {invoices.map((inv) => (
            <div key={inv.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 text-xs shadow-sm">
              <div className="flex items-center gap-2.5">
                <Receipt className="h-4 w-4 text-emerald-600" />
                <div>
                  <div className="font-bold text-slate-900">{inv.id} — {inv.customerName}</div>
                  <div className="text-[11px] text-slate-500">Mode: {inv.paymentMode}</div>
                </div>
              </div>
              <span className="font-extrabold text-emerald-700">₹{inv.grandTotal.toLocaleString("en-IN")}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
