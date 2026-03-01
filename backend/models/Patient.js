import mongoose from "mongoose";

const patientSchema = mongoose.Schema(
    {
        name: { type: String, required: true },
        age: { type: Number, required: true },
        gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
        bloodGroup: { type: String, required: true },
        mobileNumber: { type: String, required: true },
        address: { type: String },
        medicalHistory: { type: String },
        lastVisitNotes: { type: String },
        isReturningPatient: { type: Boolean, default: false },
        assignedDoctor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        admittedDate: { type: Date, default: Date.now },
        roomNumber: { type: Number },
        wardType: { type: String, enum: ["General", "Private", "ICU"], default: "General" },
        status: { type: String, enum: ["Admitted", "Discharged", "Under Observation"], default: "Under Observation" }
    },
    { timestamps: true }
);

const Patient = mongoose.model("Patient", patientSchema);
export default Patient;
