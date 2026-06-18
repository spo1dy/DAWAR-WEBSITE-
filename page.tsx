"use client";
import { useState } from "react";
import { AppointmentsProvider } from "../components/AppointmentsContext";
import BookingPage from "../components/BookingPage";
import ConfirmPage from "../components/ConfirmPage";
import { Appointment } from "@/lib/data";

export default function BookRoute() {
  const [dark, setDark] = useState(true);
  const [done, setDone] = useState(false);
  const [booking, setBooking] = useState<Appointment | null>(null);

  function handleBooked(appt: Appointment) {
    setBooking(appt);
    setDone(true);
  }

  return (
    <AppointmentsProvider>
      <div className={`app${dark ? "" : " light"}`}>
        {!done
          ? <BookingPage dark={dark} setDark={setDark} onBooked={handleBooked} />
          : <ConfirmPage booking={booking} />
        }
      </div>
    </AppointmentsProvider>
  );
}
