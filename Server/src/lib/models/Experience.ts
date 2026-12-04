import { Schema, model, models } from "mongoose";

export interface ExperienceDocument {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  bullets: string[];
  order: number;
}

const experienceSchema = new Schema<ExperienceDocument>(
  {
    role: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, default: "" },
    period: { type: String, default: "" },
    type: { type: String, default: "Professional Experience" },
    summary: { type: String, default: "" },
    bullets: { type: [String], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Experience =
  models.Experience ?? model<ExperienceDocument>("Experience", experienceSchema);
