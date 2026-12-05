"use client";

import { useCallback, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { validateEnquiry, type EnquiryInput, type FieldErrors } from "@/lib/enquiry";
import { trackEvent } from "@/lib/gtag";

export type EnquiryStatus = "idle" | "submitting" | "success" | "error";
/** "validation": the visitor can fix the form. "delivery": the enquiry did not reach us; offer phone/WhatsApp. */
export type EnquiryFailure = "validation" | "delivery" | null;

function newSubmissionId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

/**
 * Submits an enquiry to /api/enquiry with client-side validation first.
 * Adds the current page, the time the form was shown (bot filtering) and a submission id, so
 * a double submit or a retry after a lost response is stored only once.
 */
export function useEnquiry() {
  const pathname = usePathname();
  const startedAt = useRef(Date.now());
  const submissionId = useRef(newSubmissionId());
  const inFlight = useRef(false);
  const [status, setStatus] = useState<EnquiryStatus>("idle");
  const [failure, setFailure] = useState<EnquiryFailure>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState<string | undefined>();

  const reset = useCallback(() => {
    startedAt.current = Date.now();
    submissionId.current = newSubmissionId();
    setStatus("idle");
    setFailure(null);
    setErrors({});
    setMessage("");
    setReference(undefined);
  }, []);

  const submit = useCallback(
    async (input: Omit<EnquiryInput, "startedAt" | "sourcePage" | "submissionId"> & { sourcePage?: string }) => {
      if (inFlight.current) return false;
      const payload: EnquiryInput = {
        ...input,
        sourcePage: input.sourcePage || pathname || undefined,
        startedAt: startedAt.current,
        submissionId: submissionId.current,
      };
      const { errors: found } = validateEnquiry(payload);
      setErrors(found);
      if (Object.keys(found).length > 0) {
        setStatus("error");
        setFailure("validation");
        setMessage("Please correct the highlighted fields.");
        return false;
      }

      inFlight.current = true;
      setStatus("submitting");
      setFailure(null);
      setMessage("");
      try {
        const res = await fetch("/api/enquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json.ok) {
          const fieldErrors = json.errors || {};
          setErrors(fieldErrors);
          setStatus("error");
          setFailure(res.status === 422 && Object.keys(fieldErrors).length > 0 ? "validation" : "delivery");
          setMessage(json.error || "Your enquiry was not sent.");
          return false;
        }
        setReference(typeof json.reference === "string" ? json.reference : undefined);
        setStatus("success");
        trackEvent("generate_lead", {
          enquiry_type: payload.type,
          product: payload.product?.name,
          model: payload.product?.model,
          items: payload.items?.length,
          source_page: payload.sourcePage,
        });
        return true;
      } catch {
        setStatus("error");
        setFailure("delivery");
        setMessage("We could not reach the server. Check your connection and try again.");
        return false;
      } finally {
        inFlight.current = false;
      }
    },
    [pathname],
  );

  return { status, failure, errors, message, reference, submit, reset };
}
