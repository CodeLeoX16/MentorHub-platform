// Purpose: Renders the React Payment page.
// Flow: Loads state or API data, handles interactions, renders JSX, and exports the page.

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Table, Button, Spin, Tag, Tooltip, Empty } from "antd";
import { MdOutlineCurrencyRupee } from "react-icons/md";
import { FiRefreshCw } from "react-icons/fi";
import Dashboard from "./dashboard";
import bookingApi from "../../apiManger/booking";
import useUserStore from "../../store/user";
import moment from "moment";

const Payment = () => {
  const { user } = useUserStore();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchPayments = useCallback(async () => {
    setLoading(true);
    try {
      const res =
        user?.role === "mentor"
          ? await bookingApi.getMentorBookings()
          : await bookingApi.getStudentBookigs();
      setRows(res?.data?.bookings || []);
    } catch (err) {
      setRows([]);
    }
    setLoading(false);
  }, [user?.role]);

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  const stats = useMemo(() => {
    const confirmedRows = rows.filter((r) => r.status === "confirmed");
    const pendingRows = rows.filter((r) => r.status === "pending");
    const totalAmount = confirmedRows.reduce(
      (sum, r) => sum + (Number(r.price) || 0),
      0
    );

    return {
      totalAmount,
      confirmedCount: confirmedRows.length,
      pendingCount: pendingRows.length,
    };
  }, [rows]);

  const columns = useMemo(
    () => [
      {
        title: "Booking ID",
        dataIndex: "_id",
        key: "_id",
        render: (val) => (
          <span className="font-mono text-xs font-semibold text-slate-700 bg-slate-100 px-2 py-1 rounded-md">
            #{val?.slice(-6)?.toUpperCase() || "-"}
          </span>
        ),
        width: 130,
      },
      {
        title: "Date",
        dataIndex: "dateAndTime",
        key: "dateAndTime",
        render: (text) => (text ? moment(text).format("DD MMM YYYY") : "-"),
      },
      {
        title: "Time",
        dataIndex: "dateAndTime",
        key: "time",
        render: (text) => (text ? moment(text).format("hh:mm A") : "-"),
        width: 120,
      },
      {
        title: "Amount",
        dataIndex: "price",
        key: "price",
        render: (price) => (
          <span className="font-bold text-slate-900">
            {price !== undefined && price !== null ? `₹${price}` : "-"}
          </span>
        ),
        width: 120,
      },
      {
        title: "Status",
        dataIndex: "status",
        key: "status",
        width: 140,
        render: (status) => {
          const normalized = status || "pending";
          const color =
            normalized === "confirmed"
              ? "green"
              : normalized === "pending"
              ? "gold"
              : "red";
          return (
            <Tag color={color} className="capitalize rounded-full px-2.5 py-0.5 font-medium">
              {normalized}
            </Tag>
          );
        },
      },
    ],
    []
  );

  return (
    <Dashboard>
      <div className="space-y-6">
        {/* Header Card */}
        <div className="p-4 sm:p-6 bg-white border border-slate-200/90 rounded-2xl shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center border border-blue-100 shrink-0">
                <MdOutlineCurrencyRupee className="text-2xl" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  Payment History
                </h2>
                <p className="text-sm text-slate-500">
                  {user?.role === "mentor"
                    ? "Track confirmed payouts and upcoming session bookings."
                    : "Review your session payments and booking statuses."}
                </p>
              </div>
            </div>

            <Tooltip title="Refresh to pull the latest booking/payment status.">
              <Button
                onClick={fetchPayments}
                loading={loading}
                icon={!loading && <FiRefreshCw size={14} />}
                className="!inline-flex !items-center !gap-1.5 !rounded-lg !border-slate-200 !text-slate-700 hover:!border-[#1D4ED8] hover:!text-[#1D4ED8]"
              >
                Refresh
              </Button>
            </Tooltip>
          </div>

          {/* Quick Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {user?.role === "mentor" ? "Confirmed Earnings" : "Total Paid"}
              </p>
              <p className="text-2xl font-extrabold text-[#1D4ED8] mt-1">
                ₹{stats.totalAmount}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Confirmed
              </p>
              <p className="text-2xl font-extrabold text-emerald-700 mt-1">
                {stats.confirmedCount}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-100">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Pending
              </p>
              <p className="text-2xl font-extrabold text-amber-700 mt-1">
                {stats.pendingCount}
              </p>
            </div>
          </div>
        </div>

        {/* Table Card */}
        <div className="p-4 sm:p-6 bg-white border border-slate-200/90 rounded-2xl shadow-sm">
          {loading ? (
            <div className="flex justify-center py-12">
              <Spin size="large" />
            </div>
          ) : rows.length === 0 ? (
            <div className="py-10">
              <Empty description="No payment records yet." />
            </div>
          ) : (
            <Table
              columns={columns}
              dataSource={rows}
              scroll={{ x: true }}
              pagination={{ pageSize: 6, showSizeChanger: false }}
              rowKey={(record) => record._id}
            />
          )}
        </div>
      </div>
    </Dashboard>
  );
};

export default Payment;