// Purpose: Renders the React Schedule page.
// Flow: Loads state or API data, handles interactions, renders JSX, and exports the page.

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Card, Button, TimePicker, message, Tag, DatePicker } from "antd";
import moment from "moment";
import { HiCalendarDays, HiCheckCircle } from "react-icons/hi2";
import Dashboard from "./dashboard";
import availabilityApi from "../../apiManger/availability";
import useUserStore from "../../store/user";

const DAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

const WEEKDAYS = ["monday", "tuesday", "wednesday", "thursday", "friday"];

const EMPTY_WEEK = {
  monday: [],
  tuesday: [],
  wednesday: [],
  thursday: [],
  friday: [],
  saturday: [],
  sunday: [],
};

const Schedule = () => {
  const [weeklyAvailability, setWeeklyAvailability] = useState(EMPTY_WEEK);
  const [unavailableDates, setUnavailableDates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasExisting, setHasExisting] = useState(false);
  const { user } = useUserStore();

  const stripSlotFields = (slot) => ({
    startTime: slot.startTime,
    endTime: slot.endTime,
  });

  const fetchAvailability = useCallback(async () => {
    setLoading(true);
    try {
      const res = await availabilityApi.getOwnAvailability();
      if (res?.data?.availability) {
        const { weeklyAvailability: savedWeek, unavailableDates: savedDates } =
          res.data.availability;
        setWeeklyAvailability({
          monday: (savedWeek?.monday || []).map(stripSlotFields),
          tuesday: (savedWeek?.tuesday || []).map(stripSlotFields),
          wednesday: (savedWeek?.wednesday || []).map(stripSlotFields),
          thursday: (savedWeek?.thursday || []).map(stripSlotFields),
          friday: (savedWeek?.friday || []).map(stripSlotFields),
          saturday: (savedWeek?.saturday || []).map(stripSlotFields),
          sunday: (savedWeek?.sunday || []).map(stripSlotFields),
        });
        setUnavailableDates(
          (savedDates || []).map((d) => moment(d).format("YYYY-MM-DD"))
        );
        setHasExisting(true);
      }
    } catch (e) {
      setHasExisting(false);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchAvailability();
  }, [fetchAvailability]);

  const activeDaysCount = useMemo(
    () => DAYS.filter((day) => (weeklyAvailability[day] || []).length > 0).length,
    [weeklyAvailability]
  );

  const onTimeChange = (day, value) => {
    if (!value || value.length !== 2) {
      setWeeklyAvailability((prev) => ({ ...prev, [day]: [] }));
      return;
    }
    const [start, end] = value;
    setWeeklyAvailability((prev) => ({
      ...prev,
      [day]: [
        {
          startTime: start.format("HH:mm"),
          endTime: end.format("HH:mm"),
        },
      ],
    }));
  };

  const applyMondayToWeekdays = () => {
    const mondaySlot = weeklyAvailability.monday?.[0];
    if (!mondaySlot) {
      message.info("Set a Monday time window first.");
      return;
    }
    setWeeklyAvailability((prev) => {
      const next = { ...prev };
      WEEKDAYS.forEach((day) => {
        next[day] = [{ ...mondaySlot }];
      });
      return next;
    });
    message.success("Copied Monday hours to Mon–Fri.");
  };

  const clearAllDays = () => {
    setWeeklyAvailability(EMPTY_WEEK);
  };

  const handleSave = async () => {
    setLoading(true);
    const cleanedWeekly = Object.fromEntries(
      DAYS.map((day) => [
        day,
        (weeklyAvailability[day] || []).map(stripSlotFields),
      ])
    );
    const hasAnySlot = DAYS.some(
      (day) => (cleanedWeekly[day] || []).length > 0
    );
    if (!hasAnySlot) {
      message.error("Add at least one time window before saving.");
      setLoading(false);
      return;
    }
    const payload = {
      weeklyAvailability: cleanedWeekly,
      unavailableDates: unavailableDates.map((d) =>
        moment(d, "YYYY-MM-DD").startOf("day").toISOString()
      ),
    };
    try {
      if (hasExisting) {
        await availabilityApi.updateAvailability(payload);
        message.success("Availability updated");
      } else {
        await availabilityApi.createAvailability(payload);
        message.success("Availability saved");
        setHasExisting(true);
      }
      fetchAvailability();
    } catch (err) {
      message.error("Failed to save availability");
    }
    setLoading(false);
  };

  if (user?.role !== "mentor") {
    return (
      <Dashboard>
        <Card className="!rounded-2xl !border-slate-200">
          Only mentors can manage availability.
        </Card>
      </Dashboard>
    );
  }

  return (
    <Dashboard>
      <div className="space-y-6">
        {/* Header Card */}
        <div className="p-4 sm:p-6 bg-white border border-slate-200/90 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#1D4ED8] border border-blue-100 flex items-center justify-center shrink-0">
              <HiCalendarDays size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Weekly Availability
              </h2>
              <p className="text-sm text-slate-500">
                {activeDaysCount} active {activeDaysCount === 1 ? "day" : "days"}{" "}
                configured for student bookings.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="small"
              onClick={applyMondayToWeekdays}
              className="!rounded-lg !border-slate-200 !text-slate-700 hover:!border-[#1D4ED8] hover:!text-[#1D4ED8]"
            >
              Copy Mon → Fri
            </Button>
            <Button
              size="small"
              onClick={clearAllDays}
              className="!rounded-lg !border-slate-200 !text-slate-600"
            >
              Clear All
            </Button>
            <Button
              type="primary"
              loading={loading}
              onClick={handleSave}
              className="!rounded-lg !bg-[#1D4ED8] hover:!bg-[#1E40AF]"
            >
              Save Schedule
            </Button>
          </div>
        </div>

        {/* Weekly Hours Card */}
        <Card className="!rounded-2xl !border-slate-200/90 shadow-sm">
          <div className="divide-y divide-slate-100">
            {DAYS.map((day) => {
              const slot = weeklyAvailability[day]?.[0];
              const isActive = Boolean(slot);
              return (
                <div
                  key={day}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-[150px]">
                    <span className="capitalize font-semibold text-slate-900">
                      {day}
                    </span>
                    {isActive ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <HiCheckCircle size={12} /> Open
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                        Off
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <TimePicker.RangePicker
                      format="HH:mm"
                      minuteStep={15}
                      value={
                        slot
                          ? [
                              moment(slot.startTime, "HH:mm"),
                              moment(slot.endTime, "HH:mm"),
                            ]
                          : null
                      }
                      onChange={(val) => onTimeChange(day, val)}
                      allowClear
                      className="!rounded-lg"
                    />
                    <Button
                      size="small"
                      disabled={!isActive}
                      onClick={() => onTimeChange(day, null)}
                      className="!rounded-lg"
                    >
                      Clear
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Unavailable Dates Card */}
        <Card
          title={
            <span className="font-bold text-slate-900">Unavailable Dates</span>
          }
          extra={
            <span className="text-xs font-medium text-slate-500">
              Optional blackout dates
            </span>
          }
          className="!rounded-2xl !border-slate-200/90 shadow-sm"
        >
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <DatePicker
              disabledDate={(current) =>
                current && current < moment().startOf("day")
              }
              onChange={(date) => {
                if (!date) return;
                const formatted = date.format("YYYY-MM-DD");
                setUnavailableDates((prev) =>
                  prev.includes(formatted) ? prev : [...prev, formatted]
                );
              }}
              className="!rounded-lg"
            />
            <span className="text-sm text-slate-500">
              Select a future date to block bookings.
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {unavailableDates.length === 0 ? (
              <span className="text-sm text-slate-400">No dates blocked</span>
            ) : (
              unavailableDates.map((d) => (
                <Tag
                  key={d}
                  closable
                  color="blue"
                  className="!rounded-full !px-3 !py-0.5 !text-xs !font-medium"
                  onClose={() =>
                    setUnavailableDates((prev) => prev.filter((x) => x !== d))
                  }
                >
                  {moment(d).format("DD MMM YYYY")}
                </Tag>
              ))
            )}
          </div>
        </Card>
      </div>
    </Dashboard>
  );
};

export default Schedule;