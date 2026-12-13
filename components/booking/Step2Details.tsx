"use client";

import { BookingData } from "./BookingForm";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";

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

////////

function handleChange(
  e: React.ChangeEvent<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  >
) {
  const { name, value, type, checked } = e.target as HTMLInputElement;

const isIndianNumber = data.mobile.startsWith("+91");


  // Birth Place → Auto-fill City, State, Country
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

  let finalValue: string | boolean =
    type === "checkbox" ? checked : value;

if (name === "fullName") {
  finalValue = value.slice(0, 24);
}


  // Mobile Number → Only digits, max 10
  if (name === "mobile") {
    if (!/^\d*$/.test(value)) {
      return;
    }

    finalValue = value.slice(0, 10);
  }

  update({
    [name]: finalValue,
  } as Partial<BookingData>);
}





///////


function validate() {
  // Full Name
  if (!data.fullName.trim()) {
    alert("Please enter your Full Name.");
    return false;
  }

  if (data.fullName.trim().length < 3) {
    alert("Full Name must be at least 3 characters.");
    return false;
  }

  // Gender
  if (!data.gender) {
    alert("Please select your Gender.");
    return false;
  }

  // Mobile
  if (!data.mobile.trim()) {
    alert("Please enter your WhatsApp Mobile Number.");
    return false;
  }

  // Email
  if (!data.email.trim()) {
    alert("Please enter your Email Address.");
    return false;
  }

const email = data.email.trim().toLowerCase();

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(email)) {
  alert("Please enter a valid Email Address.");
  return false;
}
  // Birth Date
  if (!data.birthDate) {
    alert("Please select your Birth Date.");
    return false;
  }

  // Birth Time
  if (!data.birthTime.trim()) {
    alert("Please enter your Birth Time.");
    return false;
  }

  // Birth Place
  if (!data.birthPlace.trim()) {
    alert("Please enter your Birth Place.");
    return false;
  }

  const birthPlaceRegex =
    /^[A-Za-z.'\-\s]+,\s*[A-Za-z.'\-\s]+,\s*[A-Za-z.'\-\s]+$/;

  if (!birthPlaceRegex.test(data.birthPlace.trim())) {
    alert(
      "Birth Place must be entered as: City, State, Country."
    );
    return false;
  }

  // Question
  if (!data.question.trim()) {
    alert("Please tell us what you would like guidance on.");
    return false;
  }

  if (data.question.trim().length < 10) {
    alert("Please provide a little more detail about your question.");
    return false;
  }

if (data.question.trim().length > 500) {
  alert("Your question cannot be more than 600 characters.");
  return false;
}


  // Consent
  if (!data.serviceConsent) {
    alert(
      "Please confirm that the information provided is accurate."
    );
    return false;
  }

  return true;
}









  return (
    <div className="space-y-5">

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
<h2 className="mb-6 text-xl font-semibold">
  👤 Personal Information
</h2>       
        <div className="grid gap-4 md:grid-cols-2">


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

  <div className="flex gap-4">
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
    Whatsapp Mobile Number <span className="text-red-500">*</span>
  </label>

<PhoneInput
  defaultCountry="in"
  value={data.mobile}
  onChange={(phone) => update({ mobile: phone })}
/>

<p className="text-xs text-slate-500">
    We'll use this to send your consultation updates.
  </p>
</div>


<div className="space-y-2">
  <label className="text-sm font-medium">
    Email Address <span className="text-red-500">*</span>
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
We'll send your booking confirmation, meeting details and consultation summary here. 
 </p>
</div>


</div>
</section>

      {/* Birth Details */}

      <section className="rounded-3xl border p-8">

        <h2 className="mb-6 text-xl font-semibold">
🎂 Birth Details       
        </h2>

        <div className="grid gap-4 md:grid-cols-2">

<div className="space-y-2">
  <label className="text-sm font-medium">
    Birth Date <span className="text-red-500">*</span>
  </label>


<input
  type="date"
  name="birthDate"
  value={data.birthDate}
  onChange={handleChange}
  min="1900-01-01"
  max={new Date().toISOString().split("T")[0]}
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

        <h2 className="mb-6 text-xl font-semibold">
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
          maxLength={600}
          onChange={handleChange}
          className="w-full rounded-xl border p-3"
        />

<div className="mt-1 text-right text-xs text-slate-500">
  {data.question.length}/500 characters
</div>


      </section>

      {/* Consent */}

{/* Consent */}

<section className="rounded-3xl border p-8">

  <h2 className="mb-6 text-xl font-semibold">
  
🔒 Privacy & Consent
</h2>

  <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-5">
    <div className="flex items-start gap-3">
      <span className="text-xl">🔒</span>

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



<div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button
          onClick={back}
          className="rounded-full border px-6 py-2.5"
        >
          Back
        </button>

        <button
onClick={() => {
  if (validate()) {
    next();
  }
}}       

   className="rounded-full bg-yellow-400 px-6 py-2.5 font-semibold hover:bg-yellow-500"
        >
          Review Details
        </button>

      </div>

    </div>
  );
}
