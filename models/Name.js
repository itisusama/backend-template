import mongoose from "mongoose";

const nameSchema = new mongoose.Schema({
  name: { type: String, required: true },
  message: { type: String },
}, { timestamps: true });

export const Name = mongoose.model("Name", nameSchema);
