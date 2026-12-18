
const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    area: {
      type: String,
      required: true,
      trim: true,
    },

    landmark: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    wasteType: {
      type: String,
      required: true,
      enum: ["Household", "Plastic", "Construction", "Other"],
    },

    status: {
      type: String,
      enum: ["Reported", "In Progress", "Collected"],
      default: "Reported",
    },

    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Report = mongoose.model("Report", reportSchema);

module.exports = Report;
