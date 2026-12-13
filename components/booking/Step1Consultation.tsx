"use client";

import { CONSULTATIONS } from "@/config/consultations";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { BookingData } from "./BookingForm";
import { Star } from "lucide-react";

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
    <div className="space-y-1">
      <div className="text-center">
        <h1 className="text-2xl font-bold">
          AAAAAAAAAAAAAAA Choose Your Consultation
        </h1>

      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {CONSULTATIONS.map((item) => {
          const selected = data.consultationId === item.id;

          return (
            <div
              key={item.id}
              onClick={() =>{
  update({
              consultationId: item.id,
                });
              }}
              className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                selected
                  ? "border-4 border-yellow-400 shadow-lg"
                  : "border"
              }`
		}
            >

  <CardContent className="space-y-3 p-5">

<div className="flex items-start justify-between">
  <div>
    <div className="flex items-center gap-2">
      <h2 className="text-xl font-bold">
        {item.name}
      </h2>

      {item.popular && (
 <Star
    className="h-4 w-4 fill-yellow-400 text-yellow-400"
  />     
 )}
    </div>

    <p className="mt-2 text-slate-600">
      {item.shortDescription}
    </p>
  </div>

  <div className="rounded-full bg-yellow-100 px-4 py-2">
    <span className="text-2xl font-bold text-yellow-700">
      ₹{item.price}
    </span>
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

                <div className="border-t pt-3 text-sm text-slate-500">
                  {item.duration} Minutes Consultation
                </div>
              </CardContent>
            </div>
          );
        })}
      </div>

<div className="mt-8 border-t border-slate-200 pt-4">
  <div className="flex justify-end">
    <Button
      size="lg"
      onClick={next}
      className="rounded-full px-8"
    >
      Continue →
    </Button>
  </div>
</div>

    </div>
    );
}
