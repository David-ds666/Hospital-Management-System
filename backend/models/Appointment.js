import mongoose from "mongoose";

const appointmentSchema = mongoose.Schema(
    {
        patientName: { type: String, required: true },
        doctor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        date: { type: Date, required: true },
        time: { type: String, required: true },
        reason: { type: String },
        status: {
            type: String,
            enum: ["Scheduled", "Completed", "Cancelled"],
            default: "Scheduled"
        }
    },
    { timestamps: true }
);

const Appointment = mongoose.model("Appointment", appointmentSchema);
export default Appointment;
