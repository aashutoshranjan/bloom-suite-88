import { expect, test } from "bun:test";
import {
  internshipProgramDurationOptions,
  internshipProgramEnrollmentSchema,
  internshipPrograms,
} from "../src/lib/internship-programs.ts";

const validEnrollment = {
  internship_domain: "Data Analyst",
  full_name: "Aashutosh Kumar",
  email: "candidate@example.com",
  phone: "+91 98765 43210",
  preferred_duration: "2",
};

test("the catalog contains all 44 tracks from the enrollment brief", () => {
  expect(internshipPrograms).toHaveLength(44);
});

test("duration choices are exactly 1, 2, or 3 months", () => {
  expect(internshipProgramDurationOptions).toEqual(["1", "2", "3"]);
});

test("a valid enrollment includes a listed track and the required candidate details", () => {
  expect(internshipProgramEnrollmentSchema.safeParse(validEnrollment).success).toBe(true);
});

test("an unlisted internship domain cannot be submitted", () => {
  expect(
    internshipProgramEnrollmentSchema.safeParse({ ...validEnrollment, internship_domain: "Unlisted Track" })
      .success,
  ).toBe(false);
});

test("invalid email, phone number, and duration are rejected", () => {
  expect(internshipProgramEnrollmentSchema.safeParse({ ...validEnrollment, email: "not-an-email" }).success).toBe(
    false,
  );
  expect(internshipProgramEnrollmentSchema.safeParse({ ...validEnrollment, phone: "123" }).success).toBe(false);
  expect(
    internshipProgramEnrollmentSchema.safeParse({ ...validEnrollment, preferred_duration: "4" }).success,
  ).toBe(false);
});