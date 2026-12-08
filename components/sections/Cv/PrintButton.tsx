"use client";
import { Download, Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <div className="flex flex-wrap gap-2 print:hidden">
      <a
        href="/Nguyen-Van-Hieu-CV.pdf"
        download
        className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
      >
        <Download size={15} />
        Download PDF
      </a>
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-indigo-400 dark:border-gray-700 dark:text-gray-200 dark:hover:border-indigo-600"
      >
        <Printer size={15} />
        Print
      </button>
    </div>
  );
}
