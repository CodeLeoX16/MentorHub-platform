// Purpose: Renders the React Booking Page page.
// Flow: Loads state or API data, handles interactions, renders JSX, and exports the page.

import React, { useEffect, useState, useCallback } from "react";
import { Table, Button, Spin } from "antd";
import moment from "moment";
import Layout from "../../components/Layout";
import booking from "../../apiManger/booking";
import useUserStore from "../../store/user";
import { HiCalendarDays, HiClock, HiSparkles } from "react-icons/hi2";
import "./bookingPage.css";

const Booking = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("upcoming"); // 'upcoming' or 'past'
  const { user } = useUserStore();

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {   
      const res =
        user?.role === "mentor"
          ? await booking.getMentorBookings()
          : await booking.getStudentBookigs();
      setBookings(res?.data?.bookings || []);
    } catch (e) {
      setBookings([]);
    }
    setLoading(false);
  }, [user?.role]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handlePayNow = (bookingId) => {
    // handle payment logic for the booking
  };

  // Filter bookings based on active tab
  const filteredBookings = bookings.filter((booking) => {
    if (activeTab === "upcoming") {
      return moment(booking.dateAndTime).isAfter(moment()); // Future bookings
    } else {
      return moment(booking.dateAndTime).isBefore(moment()); // Past bookings
    }
  });

  const columns = [
    {
      title: "Date",
      dataIndex: "dateAndTime",
      key: "dateAndTime",
      render: (text) => moment(text).format("DD MMM YYYY, hh:mm A"),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price) => `₹${price}`,
    },
    {
      title: "Action",
      key: "action",
      render: (text, record) =>
        record.status === "pending" ? (
          <Button type="primary" onClick={() => handlePayNow(record._id)}>
            Pay Now
          </Button>
        ) : null,
    },
  ];

  return (
    <Layout>
      <div className="booking-page mx-auto w-full max-w-6xl">
        <section className="booking-hero relative mb-8 overflow-hidden rounded-3xl border border-blue-100/80 px-6 py-8 shadow-sm sm:px-9 sm:py-10">
          <div className="booking-hero-glow pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-blue-200/50 blur-3xl" />
          <div className="relative max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1 text-xs font-semibold text-blue-800 shadow-sm">
              <HiSparkles className="text-blue-600" aria-hidden="true" />
              YOUR MENTORHUB JOURNEY
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Your Bookings
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
              Keep your mentoring sessions in view and get ready for your next
              step forward.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/80 bg-white/75 px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm backdrop-blur">
              <HiCalendarDays className="text-lg text-blue-600" aria-hidden="true" />
              <span>
                {filteredBookings.length}{" "}
                {activeTab === "upcoming" ? "upcoming" : "past"} sessions
              </span>
            </div>
          </div>
        </section>

        <section className="booking-content rounded-3xl border border-slate-200/80 bg-white/90 p-4 shadow-[0_12px_40px_rgba(30,64,175,0.07)] sm:p-7">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Session history
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Switch between your scheduled and completed sessions.
              </p>
            </div>
            <div
              className="booking-tabs inline-flex w-full rounded-xl bg-slate-100 p-1 sm:w-auto"
              role="tablist"
              aria-label="Booking status"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "upcoming"}
                className={`booking-tab ${activeTab === "upcoming" ? "is-active" : ""}`}
                onClick={() => setActiveTab("upcoming")}
              >
                <HiClock aria-hidden="true" />
                Upcoming
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "past"}
                className={`booking-tab ${activeTab === "past" ? "is-active" : ""}`}
                onClick={() => setActiveTab("past")}
              >
                <HiCalendarDays aria-hidden="true" />
                Past
              </button>
            </div>
          </div>

          <div className="booking-table overflow-hidden rounded-2xl border border-slate-200/80">
            {loading ? (
              <div className="flex min-h-56 items-center justify-center">
                <Spin size="large" />
              </div>
            ) : (
              <Table
                columns={columns}
                dataSource={filteredBookings}
                scroll={{ x: true }}
                pagination={{ pageSize: 5 }}
                rowKey={(record) => record._id}
                locale={{
                  emptyText: (
                    <div className="py-8">
                      <HiCalendarDays className="mx-auto mb-3 text-3xl text-blue-300" aria-hidden="true" />
                      <p className="font-semibold text-slate-700">No {activeTab} bookings yet</p>
                      <p className="mt-1 text-sm text-slate-500">
                        Your sessions will appear here when they're available.
                      </p>
                    </div>
                  ),
                }}
              />
            )}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Booking;
