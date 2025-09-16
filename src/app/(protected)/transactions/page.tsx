import React, { JSX } from "react";

import DashboardHeader from "@/components/DashboardHeader";
import FilterTable from "@/components/FilterTable";
import TransactionsTable from "@/components/TransactionsTable";

export default function Transaction(): JSX.Element {
  return (
    <div className="p-4 md:p-8 w-full bg-gray-50 min-h-screen space-y-8">
      <DashboardHeader />

      <div className="mb-8 bg-white p-4 md:p-8 rounded-lg">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <h1 className="font-medium text-lg md:text-3xl">Transactions</h1>

          <button className="border-2 border-gray-400 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100 transition">
            Export PDF
          </button>
        </div>

        <div className="border-2 rounded-md border-gray-400 p-4">
          <FilterTable />
          <TransactionsTable />
        </div>
      </div>
    </div>
  );
}
