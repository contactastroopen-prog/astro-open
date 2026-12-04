"use client";

import { useState } from "react";
import { ConsultationSelector } from "./ConsultationSelector";

export function BookingForm() {
  const [consultation, setConsultation] =
    useState("general");

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <ConsultationSelector
        selected={consultation}
        onSelect={setConsultation}
      />
    </div>
  );
}
