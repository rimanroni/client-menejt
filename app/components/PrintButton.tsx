"use client";

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="rounded-xl bg-blue-600 px-5 py-3 text-white hover:bg-blue-500"
    >
      🖨️ Print Invoice
    </button>
  );
}