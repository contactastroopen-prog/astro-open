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

  if (name === "birthPlace") {
    const parts = value.split(",");

    update({
      birthPlace: value,
      birthCity: parts[0]?.trim() ?? "",
      birthState: parts[1]?.trim() ?? "",
      birthCountry: parts[2]?.trim() ?? "",
    });

    return;
  }

  update({
    [name]: type === "checkbox" ? checked : value,
  } as Partial<BookingData>);
  }

function validate() {
  if (!data.fullName.trim()) {
    alert("Please enter your Full Name.");
    return false;
  }

  if (!data.gender) {
    alert("Please select your Gender.");
    return false;
  }

  if (!data.mobile.trim()) {
    alert("Please enter your Mobile Number.");
    return false;
  }

  if (!data.birthDate) {
    alert("Please enter your Birth Date.");
    return false;
  }

  if (!data.birthTime) {
    alert("Please enter your Birth Time.");
    return false;
  }

  if (!(data.birthPlace ?? "").trim()) {
    alert("Please enter your Birth Place.");
    return false;
  }

  if (!data.question.trim()) {
    alert("Please tell us what you would like guidance on.");
    return false;
  }

  if (!data.serviceConsent) {
    alert("Please confirm that the information is accurate.");
    return false;
  }

  return true;
}




  return (
    <div className="space-y-10">

      <div>
        <h1 className="text-4xl font-bold">
          Your Details
        </h1>

<p className="mt-3 text-sm text-slate-500">
  Fields marked with <span className="text-red-500">*</span> are required.
</p>




        <p className="mt-2 text-slate-600">
          All information shared with Astro Open is kept
          strictly confidential.
        </p>
      </div>

      {/* Personal Information */}

      <section className="rounded-3xl border p-8">
<h2 className="mb-6 text-2xl font-semibold">
  👤 Personal Information
</h2>       
        <div className="grid gap-6 md:grid-cols-2">


<div className="space-y-2">
  <label className="text-sm font-medium">
    Full Name <span className="text-red-500">*</span>
  </label>

  <input
    name="fullName"
    placeholder="As per your official documents"
    value={data.fullName}
    onChange={handleChange}
    className="w-full rounded-xl border p-3"
  />

  <p className="text-xs text-slate-500">
    This helps us prepare your consultation accurately.
  </p>
</div>


<div className="space-y-3">
  <label className="text-sm font-medium">
    Gender <span className="text-red-500">*</span>
  </label>

  <div className="flex gap-6">
    <label className="flex items-center gap-2">
      <input
        type="radio"
        name="gender"
        value="Male"
        checked={data.gender === "Male"}
        onChange={handleChange}
      />
      Male
    </label>

    <label className="flex items-center gap-2">
      <input
        type="radio"
        name="gender"
        value="Female"
        checked={data.gender === "Female"}
        onChange={handleChange}
      />
      Female
    </label>

    <label className="flex items-center gap-2">
      <input
        type="radio"
        name="gender"
        value="Other"
        checked={data.gender === "Other"}
        onChange={handleChange}
      />
      Other
    </label>
  </div>
</div>

<div className="space-y-2">
  <label className="text-sm font-medium">
    Mobile Number <span className="text-red-500">*</span>
  </label>

  <input
    name="mobile"
    type="tel"
    inputMode="numeric"
    maxLength={10}
    placeholder="9876543210"
    value={data.mobile}
    onChange={handleChange}
    className="w-full rounded-xl border p-3"
  />

  <p className="text-xs text-slate-500">
    We'll use this to send your consultation updates.
  </p>
</div>


<div className="space-y-2">
  <label className="text-sm font-medium">
    Email Address
  </label>

  <input
    name="email"
    type="email"
    placeholder="yourname@example.com"
    value={data.email}
    onChange={handleChange}
    className="w-full rounded-xl border p-3"
  />

  <p className="text-xs text-slate-500">
    Optional. Your consultation summary and updates can be sent here.
  </p>
</div>


        </div>
      </section>

      {/* Birth Details */}

      <section className="rounded-3xl border p-8">

        <h2 className="mb-6 text-2xl font-semibold">
🎂 Birth Details       
        </h2>

        <div className="grid gap-6 md:grid-cols-2">

<div className="space-y-2">
  <label className="text-sm font-medium">
    Birth Date <span className="text-red-500">*</span>
  </label>

  <input
    type="date"
    name="birthDate"
    value={data.birthDate}
    onChange={handleChange}
    className="w-full rounded-xl border p-3"
  />

  <p className="text-xs text-slate-500">
    Example: 15 Aug 1995
  </p>
</div>

<div className="space-y-2">
  <label className="text-sm font-medium">
    Birth Time <span className="text-red-500">*</span>
  </label>

  <input
    type="time"
    name="birthTime"
    value={data.birthTime}
    onChange={handleChange}
    className="w-full rounded-xl border p-3"
  />

</div>


<div className="space-y-2 md:col-span-2">
  <label className="text-sm font-medium">
    Birth Place <span className="text-red-500">*</span>
  </label>

  <input
    name="birthPlace"
    placeholder="e.g. Pune, Maharashtra, India"
    value={data.birthPlace}
    onChange={handleChange}
    className="w-full rounded-xl border p-3"
  />

  <p className="text-xs text-slate-500">
    Enter City, State and Country separated by commas.
  </p>
</div>


        </div>

      </section>

      {/* Consultation */}

      <section className="rounded-3xl border p-8">

        <h2 className="mb-6 text-2xl font-semibold">
⭐ Consultation Preferences      
  </h2>


<div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-5">
  <h3 className="font-semibold text-blue-900">
    🌐 Consultation Mode
  </h3>

  <p className="mt-2 text-sm leading-6 text-blue-700">
    Your consultation will be conducted online. Meeting details
    will be shared after your payment has been successfully
    completed.
  </p>
</div>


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

{/* Consent */}

<section className="rounded-3xl border p-8">

  <h2 className="mb-6 text-2xl font-semibold">
  
🔒 Privacy & Consent
</h2>

  <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-5">
    <div className="flex items-start gap-3">
      <span className="text-2xl">🔒</span>

      <div>
        <h3 className="font-semibold text-green-800">
          Your Privacy Matters
        </h3>

        <p className="mt-2 text-sm leading-6 text-green-700">
          All information shared with <strong>Astro Open</strong> is
          kept strictly confidential and is used only for preparing
          your consultation. We never sell, share or disclose your
          personal information to any third party.
        </p>
      </div>
    </div>
  </div>

  <label className="mb-5 flex items-start gap-3">
    <input
      type="checkbox"
      name="serviceConsent"
      checked={data.serviceConsent}
      onChange={handleChange}
      className="mt-1"
    />

    <span className="text-sm leading-6">
      I confirm that all the information provided above is accurate
      and belongs to me. I understand that incorrect birth details
      may affect the accuracy of my consultation.
      <span className="text-red-500"> *</span>
    </span>
  </label>

  <label className="flex items-start gap-3">
    <input
      type="checkbox"
      name="marketingConsent"
      checked={data.marketingConsent}
      onChange={handleChange}
      className="mt-1"
    />

    <span className="text-sm leading-6">
      I would like to receive astrology insights, offers and updates
      from Astro Open via Email and WhatsApp. (Optional)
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
 onClick={() => {
    if (validate()) {
      next();
    }}}
          className="rounded-full bg-yellow-400 px-6 py-3 font-semibold hover:bg-yellow-500"
        >
          Review Details
        </button>

      </div>

    </div>
  );
}
