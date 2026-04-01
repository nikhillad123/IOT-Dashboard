import mongoose from "mongoose";

const deviceSchema = new mongoose.Schema({
    name: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["on", "off"],
      default: "off",
    },

    temperature: {
      type: Number,
    },

    humidity: {
      type: Number,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const deviceModel = mongoose.model("Device", deviceSchema);

export default deviceModel;