"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitBooking, type BookingActionState } from "@/lib/actions/book";
import { Button } from "@/components/ui/button";

const initialState: BookingActionState = {
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className="h-12 w-full rounded-full bg-[#d4af37] px-6 text-sm font-semibold text-stone-950 shadow-sm transition-colors hover:bg-[#e2bf53]"
    >
      {pending ? "Submitting..." : "Continue to Choose a Time ?"}
    </Button>
  );
}

function TrustNote() {
  return (
    <div className="space-y-2 pt-1 text-xs leading-5 text-stone-400">
      <p>&#10003; Takes less than a minute</p>
      <p>&#10003; No payment required</p>
      <p>&#10003; Google Meet link provided after scheduling</p>
    </div>
  );
}

export function BookingForm() {
  const [state, formAction] = useActionState(submitBooking, initialState);

  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-white/8 p-5 shadow-[0_20px_80px_-45px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-6 lg:p-8">
      <form action={formAction} className="space-y-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-stone-200">
            <span>First Name *</span>
            <input
              name="firstName"
              required
              placeholder="John"
              autoComplete="given-name"
              className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white ring-0 transition-colors outline-none placeholder:text-stone-500 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
            />
          </label>
          <label className="space-y-2 text-sm text-stone-200">
            <span>Last Name *</span>
            <input
              name="lastName"
              required
              placeholder="Smith"
              autoComplete="family-name"
              className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white ring-0 transition-colors outline-none placeholder:text-stone-500 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
            />
          </label>
          <label className="space-y-2 text-sm text-stone-200 sm:col-span-2">
            <span>Email Address *</span>
            <input
              type="email"
              name="email"
              required
              placeholder="john@email.com"
              autoComplete="email"
              className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white ring-0 transition-colors outline-none placeholder:text-stone-500 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
            />
          </label>
          <label className="space-y-2 text-sm text-stone-200 sm:col-span-2">
            <span>SAP Module Interested In *</span>
            <input
              name="sapModule"
              required
              placeholder="SAP SD"
              autoComplete="off"
              className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white ring-0 transition-colors outline-none placeholder:text-stone-500 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
            />
          </label>
        </div>

        <fieldset className="space-y-4 rounded-[1.5rem] border border-stone-200/10 bg-white/5 p-4 sm:p-5">
          <legend className="px-2 text-sm font-semibold text-stone-200">
            Help us prepare for your call (Optional)
          </legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-stone-200">
              <span>Phone Number</span>
              <input
                name="phone"
                placeholder="+1 555 010 2048"
                type="tel"
                autoComplete="tel"
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white ring-0 transition-colors outline-none placeholder:text-stone-500 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
              />
            </label>
            <label className="space-y-2 text-sm text-stone-200">
              <span>Country</span>
              <input
                name="country"
                placeholder="United States"
                autoComplete="country-name"
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white ring-0 transition-colors outline-none placeholder:text-stone-500 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
              />
            </label>
            <label className="space-y-2 text-sm text-stone-200">
              <span>Current Role</span>
              <input
                name="currentRole"
                placeholder="Business Analyst"
                autoComplete="organization-title"
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white ring-0 transition-colors outline-none placeholder:text-stone-500 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
              />
            </label>
            <label className="space-y-2 text-sm text-stone-200">
              <span>Years of SAP Experience</span>
              <input
                name="experienceYears"
                placeholder="3 years"
                autoComplete="off"
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white ring-0 transition-colors outline-none placeholder:text-stone-500 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
              />
            </label>
            <label className="space-y-2 text-sm text-stone-200 sm:col-span-2">
              <span>What would you like to achieve?</span>
              <textarea
                name="careerGoal"
                rows={4}
                placeholder="Transition into SAP SD consulting"
                autoComplete="off"
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white ring-0 transition-colors outline-none placeholder:text-stone-500 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
              />
            </label>
          </div>
        </fieldset>

        {state.error ? (
          <div
            role="alert"
            aria-live="polite"
            className="rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-100"
          >
            {state.error}
          </div>
        ) : null}

        <div className="space-y-4">
          <SubmitButton />
          <TrustNote />
        </div>
      </form>
    </div>
  );
}
