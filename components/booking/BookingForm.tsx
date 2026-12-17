"use client";

import { useEffect, useState } from "react";
import { ProgressBar } from "./ProgressBar";
import { Step1Consultation } from "./Step1Consultation";
import { Step2Details } from "./Step2Details";
import { Step3Review } from "./Step3Review";
import { Step4Payment } from "./Step4Payment";

export interface BookingData {
  consultationId: string;

  fullName: string;
  gender: string;
  mobile: string;
  email: string;

  birthDate: string;
  birthTime: string;

  birthCity: string;
  birthState: string;
  birthCountry: string;

  birthPlace: string;

  consultationMode: "Online";

  question: string;

  serviceConsent: boolean;
  marketingConsent: boolean;
}

const initialData: BookingData = {
  consultationId: "general",

  fullName: "",
  gender: "",
  mobile: "",
  email: "",

  birthDate: "",
  birthTime: "",

  birthCity: "",
  birthState: "",
  birthCountry: "",

  birthPlace: "",

  consultationMode: "Online",

  question: "",

  serviceConsent: false,
  marketingConsent: false,
};

export function BookingForm() {
  const [step, setStep] = useState(1);

  const [data, setData] =
    useState<BookingData>(initialData);



useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}, [step]);

function nextStep() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });

  setStep((s) => Math.min(s + 1, 4));
}

function previousStep() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });

  setStep((s) => Math.max(s - 1, 1));
}  

  function update(values: Partial<BookingData>) {
    setData((old) => ({
      ...old,
      ...values,
    }));
  }

  return (

<div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 md:py-12"
>



      <ProgressBar
        step={step}
        totalSteps={4}
      />

      {step === 1 && (
        <Step1Consultation
          data={data}
          update={update}
          next={nextStep}
        />
      )}

      {step === 2 && (
        <Step2Details
          data={data}
          update={update}
          next={nextStep}
          back={previousStep}
        />
      )}

      {step === 3 && (
        <Step3Review
          data={data}
          back={previousStep}
          next={nextStep}
        />
      )}

{step === 4 && (
  <Step4Payment
    data={data}
    back={previousStep}
  />
)}


    </div>
  );
}
