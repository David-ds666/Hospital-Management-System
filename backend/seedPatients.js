import mongoose from "mongoose";
import Patient from "./models/Patient.js";
import User from "./models/User.js";
import dotenv from "dotenv";

dotenv.config();

const seedPatients = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for patient seeding...");

        // Get a doctor for assignment
        const doctor = await User.findOne({ role: "doctor" });
        const doctorId = doctor ? doctor._id : null;

        const detailedPatients = [
            {
                name: "John Smith",
                age: 45,
                gender: "Male",
                bloodGroup: "A+",
                mobileNumber: "+1 555-0432",
                address: "742 Evergreen Terrace, Springfield",
                medicalHistory: "Type 2 Diabetes, Hypertension",
                lastVisitNotes: "Routine follow-up for blood sugar levels. Prescribed metformin.",
                isReturningPatient: true,
                assignedDoctor: doctorId,
                status: "Under Observation"
            },
            {
                name: "Maria Garcia",
                age: 29,
                gender: "Female",
                bloodGroup: "O-",
                mobileNumber: "+1 555-9876",
                address: "123 Maple Street, Gotham City",
                medicalHistory: "None",
                lastVisitNotes: "Severe migraine and nausea. Suspected seasonal flu.",
                isReturningPatient: false,
                assignedDoctor: doctorId,
                status: "Admitted"
            },
            {
                name: "Robert Chen",
                age: 62,
                gender: "Male",
                bloodGroup: "B+",
                mobileNumber: "+1 555-1122",
                address: "456 Oak Avenue, Metropolis",
                medicalHistory: "Post-cardiac surgery (2022)",
                lastVisitNotes: "Stable pulse. Adjusting blood thinners.",
                isReturningPatient: true,
                assignedDoctor: doctorId,
                status: "Under Observation"
            },
            {
                name: "Sarah Jenkins",
                age: 34,
                gender: "Female",
                bloodGroup: "AB+",
                mobileNumber: "+1 555-3344",
                address: "987 Pine Lane, Star City",
                medicalHistory: "Asthma",
                lastVisitNotes: "Nebulizer treatment for acute asthma attack.",
                isReturningPatient: true,
                assignedDoctor: doctorId,
                status: "Discharged"
            },
            {
                name: "Kevin Peterson",
                age: 50,
                gender: "Male",
                bloodGroup: "A-",
                mobileNumber: "+1 555-6677",
                address: "321 Cedar Blvd, Central City",
                medicalHistory: "Knee injury (2020)",
                lastVisitNotes: "Complaining of lower back pain after lifting heavy weight.",
                isReturningPatient: false,
                assignedDoctor: doctorId,
                status: "Under Observation"
            },
            {
                name: "Neeraj",
                age: 28,
                gender: "Male",
                bloodGroup: "O+",
                mobileNumber: "+91 8675968576",
                address: "Civil Lines, New Delhi",
                medicalHistory: "Allergic Rhinitis",
                lastVisitNotes: "Severe seasonal allergies. Prescribed anti-histamines.",
                isReturningPatient: false,
                assignedDoctor: doctorId,
                roomNumber: 105,
                wardType: "General",
                status: "Admitted"
            },
            {
                name: "Jasmeen",
                age: 31,
                gender: "Female",
                bloodGroup: "B-",
                mobileNumber: "+91 9123456789",
                address: "Sector 17, Chandigarh",
                medicalHistory: "None",
                lastVisitNotes: "General health checkup. All vitals stable.",
                isReturningPatient: true,
                assignedDoctor: doctorId,
                status: "Discharged"
            },
            {
                name: "Vishnu",
                age: 42,
                gender: "Male",
                bloodGroup: "A+",
                mobileNumber: "+91 9988776655",
                address: "Indiranagar, Bangalore",
                medicalHistory: "High Blood Pressure",
                lastVisitNotes: "Follow-up for BP control. Recommended dash diet.",
                isReturningPatient: true,
                assignedDoctor: doctorId,
                roomNumber: 202,
                wardType: "Private",
                status: "Admitted"
            }
        ];

        for (const patient of detailedPatients) {
            const exists = await Patient.findOne({ name: patient.name, mobileNumber: patient.mobileNumber });
            if (!exists) {
                await Patient.create(patient);
                console.log(`Created patient: ${patient.name}`);
            } else {
                console.log(`${patient.name} already exists.`);
            }
        }

        console.log("Patient seeding completed successfully!");
        process.exit();
    } catch (error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
};

seedPatients();
