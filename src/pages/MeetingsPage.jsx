import React from "react";

export const SUDHI_MEETING_DEPARTMENTS = ["Sudhi Impex"];

export default function MeetingsPage() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-base font-extrabold text-slate-900">Sudhi Impex Meetings</h2>
      <p className="mt-0.5 text-xs text-slate-500">
        Department: {SUDHI_MEETING_DEPARTMENTS.join(" • ")}
      </p>
    </div>
  );
}
