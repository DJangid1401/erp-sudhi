import { Calendar, LayoutDashboard, Package, ShoppingBag } from "lucide-react";

export const COMPANIES = [
  {
    id: "Sudhi Impex",
    name: "Sudhi Impex",
    altName: "Sudhi Impex",
    short: "SI",
    sector: "Import & Trading",
    location: "Mumbai",
  },
];

export const WORKSPACES = [
  { id: "Dashboard", title: "Dashboard", desc: "Sudhi Impex overview & 29 EXIM Lots.", icon: LayoutDashboard },
  { id: "Sales", title: "Sales & Billing", desc: "Retail counter billing, split payment & credit cycle.", icon: ShoppingBag },
  { id: "Inventory", title: "Inventory & QR", desc: "Received stock from Siona & Goregaon branch.", icon: Package },
  { id: "Meetings", title: "Meetings", desc: "Sudhi Impex & EXIM syncs.", icon: Calendar },
];

export const COMPANY_BADGE = {
  "Sudhi Impex": "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export const COMPANY_SOLID = {
  "Sudhi Impex": "bg-emerald-600",
};
