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
    default: 25
  },

  humidity: {
    type: Number,
    default: 50
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
},
  {
    timestamps: true,
  }
);

const deviceModel = mongoose.model("Device", deviceSchema);

export default deviceModel;