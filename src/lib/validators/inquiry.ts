import { z } from "zod";
import {
  normalizeEmail,
  normalizePhone,
  sanitizeMultiline,
  sanitizeSingleLine,
} from "../sanitize.ts";

export const INQUIRY_TYPE_OPTIONS = [
  {
    value: "general-contracts",
    label: "General Inquiries",
  },
  {
    value: "construction-of-roads",
    label: "Construction of Roads",
  },
  {
    value: "construction-of-buildings",
    label: "Construction of Buildings",
  },
  {
    value: "erosion-control",
    label: "Erosion Control",
  },
  {
    value: "supply-of-medical-equipment",
    label: "Supply of Medical Equipment",
  },
  {
    value: "consultancy",
    label: "Consultancy",
  },
  {
    value: "empowerment-programs",
    label: "Empowerment Program",
  },
] as const;

export const INQUIRY_TYPE_VALUES = INQUIRY_TYPE_OPTIONS.map((item) => item.value) as [
  (typeof INQUIRY_TYPE_OPTIONS)[number]["value"],
  ...(typeof INQUIRY_TYPE_OPTIONS)[number]["value"][]
];

export const VISITOR_CATEGORY_OPTIONS = [
  { value: "individual", label: "Individual / Community Member" },
  { value: "private", label: "Private Business / Developer" },
  { value: "government", label: "Government Agency / MDA" },
  { value: "healthcare", label: "Healthcare Institution" },
  { value: "ngo", label: "NGO / Development Partner" },
] as const;

export const VISITOR_CATEGORY_VALUES = VISITOR_CATEGORY_OPTIONS.map(
  (item) => item.value
) as [
  (typeof VISITOR_CATEGORY_OPTIONS)[number]["value"],
  ...(typeof VISITOR_CATEGORY_OPTIONS)[number]["value"][]
];

export const inquirySchema = z.object({
  inquiryType: z.enum(INQUIRY_TYPE_VALUES, {
    message: "Please select an inquiry category.",
  }),
  visitorCategory: z.enum(VISITOR_CATEGORY_VALUES).default("individual"),
  fullName: z
    .string()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(120, "Name cannot exceed 120 characters."),
  organization: z
    .string()
    .max(160, "Organization name cannot exceed 160 characters.")
    .optional()
    .default(""),
  phone: z
    .string()
    .max(24, "Phone number is too long.")
    .optional()
    .default("")
    .refine(
      (val) => val.trim() === "" || val.replace(/\D/g, "").length >= 7,
      "Phone number must contain at least 7 digits."
    ),
  email: z
    .string()
    .max(254, "Email address is too long.")
    .email("Please enter a valid email address."),
  location: z
    .string()
    .max(140, "Location cannot exceed 140 characters.")
    .optional()
    .default(""),
  details: z
    .string()
    .min(10, "Please share at least 10 characters in your message.")
    .max(5000, "Message cannot exceed 5,000 characters."),
  privacyAccepted: z.literal(true, {
    message: "Please confirm you have read and understood the privacy policy.",
  }),
  website: z.string().max(120).optional().default(""),
});

export type InquiryPayload = z.infer<typeof inquirySchema>;

export function sanitizeRawInquiryBody(body: Record<string, unknown>) {
  return {
    inquiryType: sanitizeSingleLine(body.inquiryType, 64),
    visitorCategory:
      sanitizeSingleLine(body.visitorCategory || "individual", 32) || "individual",
    fullName: sanitizeSingleLine(body.fullName, 120),
    organization: sanitizeSingleLine(body.organization ?? "", 160),
    phone: normalizePhone(body.phone ?? ""),
    email: normalizeEmail(body.email),
    location: sanitizeSingleLine(body.location ?? "", 140),
    details: sanitizeMultiline(body.details, 5000),
    privacyAccepted: body.privacyAccepted === true,
    website: sanitizeSingleLine(body.website ?? "", 120),
  };
}
