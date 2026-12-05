"use client";

import { useCallback, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { validateEnquiry, type EnquiryInput, type FieldErrors } from "@/lib/enquiry";
import { trackEvent } from "@/lib/gtag";

export type EnquiryStatus = "idle" | "submitting" | "success" | "error";

/**
 * Submits an enquiry to /api/enquiry with client-side validation first.
 * Adds the current page and the time the form was shown (for bot filtering).
 */
export function useEnquiry() {
  const pathname = usePathname();
  const startedAt = useRef(Date.now());
  const [status, setStatus] = useState<EnquiryStatus>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");

  const reset = useCallback(() => {
    startedAt.current = Date.now();
    setStatus("idle");
    setErrors({});
    setMessage("");
  }, []);

  const submit = useCallback(
    async (input: Omit<EnquiryInput, "startedAt" | "sourcePage"> & { sourcePage?: string }) => {
      const payload: EnquiryInput = {
        ...input,
        sourcePage: input.sourcePage || pathname || undefined,
        startedAt: startedAt.current,
      };
      const { errors: found } = validateEnquiry(payload);
      setErrors(found);
      if (Object.keys(found).length > 0) {
        setStatus("error");
        setMessage("Please correct the highlighted fields.");
        return false;
      }

      setStatus("submitting");
      setMessage("");
      try {
        const res = await fetch("/api/enquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json.ok) {
          setErrors(json.errors || {});
          setStatus("error");
          setMessage(json.error || "Something went wrong. Please call or WhatsApp us.");
          return false;
        }
        setStatus("success");
        trackEvent("generate_lead", {
          enquiry_type: payload.type,
          product: payload.product?.name,
          model: payload.product?.model,
          source_page: payload.sourcePage,
        });
        return true;
      } catch {
        setStatus("error");
        setMessage("You appear to be offline. Please call or WhatsApp us.");
        return false;
      }
    },
    [pathname],
  );

  return { status, errors, message, submit, reset };
}
