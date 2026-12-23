// Purpose: Renders the React Transactions page.
// Flow: Loads state or API data, handles interactions, renders JSX, and exports the page.

import React from "react";
import Dashboard from "./dashboard";
import transactionApi from "../../apiManger/transaction";
import useUserStore from "../../store/user";
import { Button } from "antd";
import toast from "react-hot-toast";

const TransactionsPage = () => {
  const user = useUserStore((state) => state.user);

  const handleDownload = async () => {
    try {
      const blob = await transactionApi.exportCsv();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `transactions_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      toast.success("CSV downloaded");
    } catch (err) {
      console.error(err);
      toast.error("Failed to download CSV");
    }
  };

  return (
    <Dashboard>
      <div className="p-4 sm:p-6 bg-white rounded-2xl border border-slate-200/90 shadow-sm space-y-3">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Transactions</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Export confirmed booking and platform ledger entries as CSV.
            </p>
          </div>
          {user?.role === "admin" ? (
            <Button
              type="primary"
              className="!bg-[#1D4ED8] hover:!bg-[#1E40AF]"
              onClick={handleDownload}
            >
              Download CSV
            </Button>
          ) : (
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-600">
              Admin only
            </span>
          )}
        </div>
      </div>
    </Dashboard>
  );
};

export default TransactionsPage;