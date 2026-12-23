// Purpose: Renders the React Bookings page.
// Flow: Loads state or API data, handles interactions, renders JSX, and exports the page.

import React, { useEffect, useState, useCallback } from "react";
import { Table, Button, Spin, Tag } from "antd";
import moment from "moment";
import booking from "../../apiManger/booking";
import Dashboard from "./dashboard";
import useUserStore from "../../store/user";

const Booking = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("upcoming");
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

  const filteredBookings = bookings.filter((item) => {
    if (activeTab === "upcoming") {
      return moment(item.dateAndTime).isAfter(moment());
    }
    return moment(item.dateAndTime).isBefore(moment());
  });

  const columns = [
    {
      title: "Date",
      dataIndex: "dateAndTime",
      key: "date",
      render: (text) => moment(text).format("DD MMM YYYY"),
    },
    {
      title: "Time",
      dataIndex: "dateAndTime",
      key: "time",
      render: (text) => moment(text).format("hh:mm A"),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag
          color={
            status === "confirmed"
              ? "green"
              : status === "pending"
              ? "gold"
              : "default"
          }
        >
          {status || "pending"}
        </Tag>
      ),
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price) => `₹${price || 0}`,
    },
    {
      title: "Meeting",
      dataIndex: "meetingLink",
      key: "meetingLink",
      render: (link) =>
        link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1D4ED8] font-semibold hover:underline"
          >
            Join Call
          </a>
        ) : (
          <span className="text-slate-400 text-xs">Pending</span>
        ),
    },
  ];

  return (
    <Dashboard>
      <div className="p-4 sm:p-6 bg-white rounded-2xl border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-slate-900">Your Bookings</h2>
          <div className="flex gap-2">
            <Button
              type={activeTab === "upcoming" ? "primary" : "default"}
              className={activeTab === "upcoming" ? "!bg-[#1D4ED8]" : ""}
              onClick={() => setActiveTab("upcoming")}
            >
              Upcoming
            </Button>
            <Button
              type={activeTab === "past" ? "primary" : "default"}
              className={activeTab === "past" ? "!bg-[#1D4ED8]" : ""}
              onClick={() => setActiveTab("past")}
            >
              Past
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <Spin size="large" />
          </div>
        ) : (
          <Table
            columns={columns}
            dataSource={filteredBookings}
            scroll={{ x: true }}
            pagination={{ pageSize: 6 }}
            rowKey={(record) => record._id}
          />
        )}
      </div>
    </Dashboard>
  );
};

export default Booking;