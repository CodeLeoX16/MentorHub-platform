// Purpose: Renders the React Admin page.
// Flow: Loads state or API data, handles interactions, renders JSX, and exports the page.

import React, { useEffect, useState } from "react";
import Dashboard from "./dashboard";
import transactionApi from "../../apiManger/transaction";
import mentorApi from "../../apiManger/mentor";
import adminApi from "../../apiManger/admin";
import serviceApi from "../../apiManger/service";
import useUserStore from "../../store/user";
import { Button, Modal, Switch } from "antd";
import toast from "react-hot-toast";
import { FiDownload } from "react-icons/fi";

const AdminDashboard = () => {
  const [summary, setSummary] = useState(null);
  const [mentors, setMentors] = useState([]);
  const [stats, setStats] = useState([]);
  const [counts, setCounts] = useState(null);
  const [bookingStats, setBookingStats] = useState({ byMentor: [], byUser: [] });
  const [allServices, setAllServices] = useState([]);
  const user = useUserStore((state) => state.user);

  useEffect(() => {
    if (!user || user.role !== "admin") return;

    const fetchSummary = async () => {
      try {
        const res = await transactionApi.summary();
        const totalsObj = { income: 0, expense: 0 };
        (res.data?.totals || []).forEach((g) => {
          if (g._id === "income") totalsObj.income = g.total;
          if (g._id === "expense") totalsObj.expense = g.total;
        });
        const count =
          res.data?.count ??
          (res.data?.byCategory || []).reduce(
            (acc, item) => acc + (item.count || 0),
            0
          );
        setSummary({ totals: totalsObj, count });
      } catch (err) {
        console.error(err);
      }
    };

    const fetchAdminData = async () => {
      try {
        const res = await mentorApi.getAllMentors();
        setMentors(res.data?.mentors || []);
      } catch (err) {
        console.error("fetch mentors", err);
      }
      try {
        const s = await mentorApi.getMentorStats();
        setStats(s.data?.stats || []);
      } catch {
        // ignore if unauthorized locally
      }
      try {
        const c = await adminApi.getCounts();
        setCounts(c.data || null);
      } catch {
        // ignore
      }
      try {
        const b = await adminApi.getBookingStats();
        setBookingStats(b.data || { byMentor: [], byUser: [] });
      } catch {
        // ignore
      }
      try {
        const sr = await serviceApi.getAllServicesAdmin();
        setAllServices(sr.data?.services || []);
      } catch {
        // ignore
      }
    };

    fetchSummary();
    fetchAdminData();
  }, [user]);

  if (!user || user.role !== "admin") {
    return (
      <Dashboard>
        <div className="p-6 bg-white border border-slate-200/90 rounded-2xl shadow-sm text-slate-700 font-medium">
          Access restricted to admins.
        </div>
      </Dashboard>
    );
  }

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
      console.error("CSV download error:", err);
      if (err.response) {
        console.error("response status:", err.response.status, err.response.data);
      }
      toast.error("Failed to download CSV");
    }
  };

  return (
    <Dashboard>
      <div className="space-y-6">
        {/* Header */}
        <div className="p-6 bg-white border border-slate-200/90 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-xs font-semibold text-[#1D4ED8] mb-1.5">
              Operations Overview
            </span>
            <h2 className="text-2xl font-extrabold text-slate-950 tracking-tight">
              Admin Dashboard
            </h2>
          </div>

          <Button
            type="primary"
            icon={<FiDownload size={14} />}
            onClick={handleDownload}
            className="!inline-flex !items-center !gap-1.5 !rounded-lg !bg-[#1D4ED8] hover:!bg-[#1E40AF]"
          >
            Download CSV
          </Button>
        </div>

        {/* Financial Summary */}
        {summary ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 bg-white border border-slate-200/90 rounded-2xl shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Total Income
              </div>
              <div className="text-2xl font-extrabold text-[#1D4ED8] mt-1">
                ₹{summary.totals.income}
              </div>
            </div>
            <div className="p-5 bg-white border border-slate-200/90 rounded-2xl shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Total Expense
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">
                ₹{summary.totals.expense}
              </div>
            </div>
            <div className="p-5 bg-white border border-slate-200/90 rounded-2xl shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Transactions
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">
                {summary.count}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-5 bg-white border border-slate-200/90 rounded-2xl text-sm text-slate-500">
            Loading financial summary...
          </div>
        )}

        {/* Platform Counts */}
        {counts && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-5 bg-white border border-slate-200/90 rounded-2xl shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Total Users
              </div>
              <div className="text-2xl font-extrabold text-slate-950 mt-1">
                {counts.totalUsers}
              </div>
            </div>
            <div className="p-5 bg-white border border-slate-200/90 rounded-2xl shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Students
              </div>
              <div className="text-2xl font-extrabold text-slate-950 mt-1">
                {counts.menteeCount}
              </div>
            </div>
            <div className="p-5 bg-white border border-slate-200/90 rounded-2xl shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Mentors
              </div>
              <div className="text-2xl font-extrabold text-[#1D4ED8] mt-1">
                {counts.mentorCount}
              </div>
            </div>
            <div className="p-5 bg-white border border-slate-200/90 rounded-2xl shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Total Bookings
              </div>
              <div className="text-2xl font-extrabold text-emerald-700 mt-1">
                {counts.totalBookings}
              </div>
            </div>
          </div>
        )}

        {/* Mentor Growth */}
        <section className="space-y-2.5">
          <h3 className="text-lg font-bold text-slate-900">Mentor Growth</h3>
          {stats && stats.length ? (
            <div className="w-full bg-white p-5 border border-slate-200/90 rounded-2xl shadow-sm">
              <svg viewBox="0 0 600 120" className="w-full h-32">
                {(() => {
                  const max = Math.max(...stats.map((s) => s.count), 1);
                  return stats.map((s, i) => {
                    const x = (i * 560) / Math.max(stats.length - 1, 1) + 20;
                    const h = (s.count / max) * 80;
                    const y = 100 - h;
                    const label = `${s._id.year}-${String(s._id.month).padStart(
                      2,
                      "0"
                    )}`;
                    return (
                      <g key={i}>
                        <rect
                          x={x - 12}
                          y={y}
                          width="24"
                          height={h}
                          fill="#1D4ED8"
                          rx="4"
                        />
                        <text
                          x={x}
                          y="112"
                          fontSize="10"
                          fill="#475569"
                          textAnchor="middle"
                        >
                          {label}
                        </text>
                      </g>
                    );
                  });
                })()}
              </svg>
            </div>
          ) : (
            <div className="p-5 bg-white border border-slate-200/90 rounded-2xl text-sm text-slate-500">
              No growth data available.
            </div>
          )}
        </section>

        {/* Booking Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="space-y-2.5">
            <h3 className="text-lg font-bold text-slate-900">
              Bookings by Mentor
            </h3>
            <div className="bg-white p-5 border border-slate-200/90 rounded-2xl shadow-sm">
              {bookingStats.byMentor && bookingStats.byMentor.length ? (
                <div className="divide-y divide-slate-100">
                  {bookingStats.byMentor.map((b) => (
                    <div
                      key={b.mentor?._id || b._id}
                      className="py-2.5 first:pt-0 last:pb-0 flex justify-between items-center text-sm"
                    >
                      <span className="text-slate-700 font-medium">
                        {b.mentor?.name || b.mentor?.username || "Unknown"}
                      </span>
                      <span className="font-bold text-[#1D4ED8] bg-blue-50 px-2.5 py-0.5 rounded-full">
                        {b.count}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-slate-500">
                  No booking stats available.
                </div>
              )}
            </div>
          </section>

          <section className="space-y-2.5">
            <h3 className="text-lg font-bold text-slate-900">
              Bookings by Mentee
            </h3>
            <div className="bg-white p-5 border border-slate-200/90 rounded-2xl shadow-sm">
              {bookingStats.byUser && bookingStats.byUser.length ? (
                <div className="divide-y divide-slate-100">
                  {bookingStats.byUser.map((b) => (
                    <div
                      key={b.user?._id || b._id}
                      className="py-2.5 first:pt-0 last:pb-0 flex justify-between items-center text-sm"
                    >
                      <span className="text-slate-700 font-medium">
                        {b.user?.name || b.user?.username || "Unknown"}
                      </span>
                      <span className="font-bold text-slate-800 bg-slate-100 px-2.5 py-0.5 rounded-full">
                        {b.count}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-slate-500">
                  No booking stats available.
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Manage Mentors */}
        <section className="space-y-2.5">
          <h3 className="text-lg font-bold text-slate-900">Manage Mentors</h3>
          <div className="bg-white p-5 border border-slate-200/90 rounded-2xl shadow-sm">
            {mentors.length ? (
              <div className="space-y-3">
                {mentors.map((m) => (
                  <div
                    key={m._id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 border border-slate-200/80 rounded-xl"
                  >
                    <div>
                      <div className="font-semibold text-slate-900">
                        {m.name || m.username}
                      </div>
                      <div className="text-sm text-slate-500">{m.email}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <a
                        className="text-sm font-semibold text-[#1D4ED8] hover:underline"
                        href={`#/mentor/${m.username}`}
                      >
                        View
                      </a>
                      <Button
                        danger
                        size="small"
                        className="!rounded-lg"
                        onClick={() => {
                          Modal.confirm({
                            title: "Delete mentor",
                            content:
                              "Delete this mentor? This cannot be undone.",
                            okText: "Delete",
                            okType: "danger",
                            onOk: async () => {
                              try {
                                await mentorApi.deleteMentor(m._id);
                                toast.success("Mentor deleted");
                                setMentors((cur) =>
                                  cur.filter((x) => x._id !== m._id)
                                );
                              } catch (err) {
                                console.error(err);
                                toast.error("Failed to delete mentor");
                              }
                            },
                          });
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-sm text-slate-500">No mentors found.</div>
            )}
          </div>
        </section>

        {/* Manage Services */}
        <section className="space-y-2.5">
          <h3 className="text-lg font-bold text-slate-900">Manage Services</h3>
          <div className="bg-white p-5 border border-slate-200/90 rounded-2xl shadow-sm">
            {allServices.length ? (
              <div className="space-y-3">
                {allServices.map((s) => (
                  <div
                    key={s._id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 border border-slate-200/80 rounded-xl"
                  >
                    <div>
                      <div className="font-semibold text-slate-900">
                        {s.name}
                      </div>
                      <div className="text-sm text-slate-500">
                        {s.description}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        Mentor: {s.mentor?.name || s.mentor?.username}
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-xs font-semibold text-slate-600">
                        Active
                      </span>
                      <Switch
                        checked={!!s.active}
                        onChange={async (checked) => {
                          try {
                            const updated = await serviceApi.updateServiceAdmin(
                              s._id,
                              { active: checked }
                            );
                            setAllServices((cur) =>
                              cur.map((x) =>
                                x._id === s._id ? updated.data.service : x
                              )
                            );
                            toast.success("Service updated");
                          } catch (err) {
                            console.error(err);
                            toast.error("Failed to update service");
                          }
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-sm text-slate-500">No services found.</div>
            )}
          </div>
        </section>
      </div>
    </Dashboard>
  );
};

export default AdminDashboard;