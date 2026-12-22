import { courses } from "../data/courses.js";
import {
  enquiryTypeOptions,
  groupTypeOptions,
  timeSlotOptions,
  learningDayOptions,
  visitTimeSlotOptions,
  visitorCountOptions,
  visitPurposeOptions,
} from "./enquiryTypes.js";

const labelFor = (options, value) =>
  options.find((option) => (option.value ?? option.slug) === value)?.label ??
  options.find((option) => option.slug === value)?.name ??
  value;

const listLabels = (options, values) =>
  (values ?? []).map((value) => labelFor(options, value)).join(", ");

// Turns a submitted enquiry form into a readable WhatsApp message. Only the
// fields the visitor actually filled in are included.
export function buildEnquiryMessage(values) {
  const formatName = labelFor(enquiryTypeOptions, values.format);
  const courseName = courses.find((c) => c.slug === values.course)?.name ?? "";

  const rows = [
    ["Name", values.fullName],
    ["Organization", values.organizationName],
    ["Contact person", values.contactPerson],
    ["Parent / guardian", values.guardianName],
    ["Student age", values.studentAge],
    ["School", values.schoolName],
    ["Grade", values.grade],
    ["Mobile", values.mobile],
    ["WhatsApp", values.whatsapp],
    ["Email", values.email],
    ["Group type", labelFor(groupTypeOptions, values.groupType)],
    ["Participants", values.participants],
    ["Age group", values.ageGroup],
    ["City", values.city],
    ["Locality", values.locality],
    ["Venue address", values.venueAddress],
    ["Class", courseName],
    ["Start date", values.startDate],
    ["Days", listLabels(learningDayOptions, values.days)],
    ["Time slot", labelFor(timeSlotOptions, values.timeSlot)],
    ["Visit date", values.visitDate],
    ["Visit time", labelFor(visitTimeSlotOptions, values.visitTimeSlot)],
    ["Visitors", labelFor(visitorCountOptions, values.numberOfVisitors)],
    ["Purpose of visit", listLabels(visitPurposeOptions, values.visitPurpose)],
    ["Message", values.message],
  ];

  const lines = rows
    .filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== "")
    .map(([label, value]) => `${label}: ${String(value).trim()}`);

  return [`Hi, I would like to enquire about: ${formatName}.`, "", ...lines].join("\n");
}
