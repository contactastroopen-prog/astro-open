"use client";

import { BookingData } from "./BookingForm";

interface Props {
  data: BookingData;
  update: (values: Partial<BookingData>) => void;
  next: () => void;
  back: () => void;
}

export function Step2Details({
  data,
  update,
  next,
  back,
}: Props) {
  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value, type, checked } = e.target as HTMLInputElement;

    update({
      [name]: type === "checkbox" ? checked : value,
    } as Partial<BookingData>);
  }

  return (
    <div className="space-y-10">

      <div>
        <h1 className="text-4xl font-bold">
          Your Details
        </h1>

        <p className="mt-2 text-slate-600">
          All information shared with Astro Open is kept
          strictly confidential.
        </p>
      </div>

      {/* Personal Information */}

      <section className="rounded-3xl border p-8">
        <h2 className="mb-6 text-2xl font-semibold">
          Personal Information
        </h2>

        <div className="grid gap-6 md:grid-cols-2">

          <input
            name="fullName"
            placeholder="Full Name *"
            value={data.fullName}
            onChange={handleChange}
            className="rounded-xl border p-3"
          />

          <select
            name="gender"
            value={data.gender}
            onChange={handleChange}
            className="rounded-xl border p-3"
          >
            <option value="">Gender *</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input
            name="mobile"
            placeholder="Mobile Number *"
            value={data.mobile}
            onChange={handleChange}
            className="rounded-xl border p-3"
          />

          <input
            name="email"
            placeholder="Email Address"
            value={data.email}
            onChange={handleChange}
            className="rounded-xl border p-3"
          />

        </div>
      </section>

      {/* Birth Details */}

      <section className="rounded-3xl border p-8">

        <h2 className="mb-6 text-2xl font-semibold">
          Birth Details
        </h2>

        <div className="grid gap-6 md:grid-cols-2">

          <input
            type="date"
            name="birthDate"
            value={data.birthDate}
            onChange={handleChange}
            className="rounded-xl border p-3"
          />

          <input
            type="time"
            name="birthTime"
            value={data.birthTime}
            onChange={handleChange}
            className="rounded-xl border p-3"
          />

<input
  name="birthPlace"
  placeholder="Birth Place (City, State, Country) *"
  value={data.birthPlace}
  onChange={handleChange}
  className="w-full rounded-xl border p-3"
/>
        </div>

      </section>

      {/* Consultation */}

      <section className="rounded-3xl border p-8">

        <h2 className="mb-6 text-2xl font-semibold">
          Consultation
        </h2>

        <select
          name="consultationMode"
          value={data.consultationMode}
          onChange={handleChange}
          className="mb-6 w-full rounded-xl border p-3"
        >
          <option>Online</option>
          <option>In Person</option>
        </select>

        <textarea
          name="question"
          rows={6}
          placeholder="What would you like guidance on? *"
          value={data.question}
          onChange={handleChange}
          className="w-full rounded-xl border p-3"
        />

      </section>

      {/* Consent */}

      <section className="rounded-3xl border p-8">

        <label className="mb-4 flex gap-3">
          <input
            type="checkbox"
            name="serviceConsent"
            checked={data.serviceConsent}
            onChange={handleChange}
          />

          <span>
            I confirm the above information is accurate.
          </span>
        </label>

        <label className="mb-4 flex gap-3">
          <input
            type="checkbox"
            checked
            readOnly
          />

          <span>
            All information shared with Astro Open is kept
            strictly confidential.
          </span>
        </label>

        <label className="flex gap-3">
          <input
            type="checkbox"
            name="marketingConsent"
            checked={data.marketingConsent}
            onChange={handleChange}
          />

          <span>
            I would like to receive updates from Astro Open
            via Email / WhatsApp.
          </span>
        </label>

      </section>

      <div className="flex justify-between">

        <button
          onClick={back}
          className="rounded-full border px-6 py-3"
        >
          Back
        </button>

        <button
          onClick={next}
          className="rounded-full bg-yellow-400 px-6 py-3 font-semibold hover:bg-yellow-500"
        >
          Review Details
        </button>

      </div>

    </div>
  );
}
