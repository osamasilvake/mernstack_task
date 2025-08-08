import mongoose from "mongoose";

const activitySchema = new mongoose.Schema({
  description: { type: String, required: true },
  completed: { type: Boolean, default: false },
});

export default mongoose.model("Activity", activitySchema);
