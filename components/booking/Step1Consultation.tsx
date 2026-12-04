"use client";

import { CONSULTATIONS } from "@/config/consultations";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { BookingData } from "./BookingForm";

interface Props {
  data: BookingData;
  update: (values: Partial<BookingData>) => void;
  next: () => void;
}

export function Step1Consultation({
  data,
  update,
  next,
}: Props) {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold">
          Choose Your Consultation
        </h1>

        <p className="mt-3 text-slate-600">
          Select the consultation that best matches your needs.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {CONSULTATIONS.map((item) => {
          const selected = data.consultationId === item.id;

          return (
            <Card
              key={item.id}
              onClick={() =>
                update({
                  consultationId: item.id,
                })
              }
              className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                selected
                  ? "border-2 border-yellow-400 shadow-lg"
                  : "border"
              }`}
            >
              <CardContent className="space-y-5 p-7">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">
                      {item.name}
                    </h2>

                    <p className="mt-2 text-slate-600">
                      {item.shortDescription}
                    </p>
                  </div>

                  <div className="rounded-full bg-yellow-100 px-4 py-2 text-lg font-bold text-yellow-700">
                    ₹{item.price}
                  </div>
                </div>

                <div className="space-y-2">
                  {item.includes.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <span className="text-green-600">✓</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 text-sm text-slate-500">
                  {item.duration} Minutes Consultation
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-end">
        <Button
          size="lg"
          disabled={!data.consultationId}
          onClick={next}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
