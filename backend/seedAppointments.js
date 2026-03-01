import mongoose from "mongoose";
import Appointment from "./models/Appointment.js";
import User from "./models/User.js";
import dotenv from "dotenv";

dotenv.config();

const seedAppointments = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for appointment seeding...");

        // Get some doctors
        const doctors = await User.find({ role: "doctor" });
        if (doctors.length === 0) {
            console.log("No doctors found. Please seed staff first.");
            process.exit(1);
        }

        const sampleAppointments = [
            {
                patientName: "John Smith",
                doctor: doctors[0]._id,
                date: new Date(Date.now() + 86400000), // Tomorrow
                time: "10:00 AM",
                reason: "Regular checkup for diabetes",
                status: "Scheduled"
            },
            {
                patientName: "Maria Garcia",
                doctor: doctors[0]._id,
                date: new Date(Date.now() + 172800000), // Day after tomorrow
                time: "02:30 PM",
                reason: "Follow-up on flu recovery",
                status: "Scheduled"
            },
            {
                patientName: "Robert Chen",
                doctor: doctors[1 % doctors.length]._id,
                date: new Date(Date.now() + 259200000), // 3 days later
                time: "11:15 AM",
                reason: "Cardiac stable-state check",
                status: "Scheduled"
            },
            {
                patientName: "Sarah Jenkins",
                doctor: doctors[0]._id,
                date: new Date(Date.now() - 86400000), // Yesterday
                time: "09:00 AM",
                reason: "Asthma nebulizer treatment",
                status: "Completed"
            },
            {
                patientName: "Neeraj",
                doctor: doctors[2 % doctors.length]._id,
                date: new Date(Date.now() + 432000000), // 5 days later
                time: "10:30 AM",
                reason: "Allergy follow-up",
                status: "Scheduled"
            },
            {
                patientName: "Vishnu",
                doctor: doctors[0]._id,
                date: new Date(Date.now() + 518400000), // 6 days later
                time: "12:00 PM",
                reason: "BP monitoring",
                status: "Scheduled"
            }
        ];

        // Clean existing appointments (optional, but good for consistent testing)
        // await Appointment.deleteMany({});

        for (const appt of sampleAppointments) {
            const exists = await Appointment.findOne({
                patientName: appt.patientName,
                date: appt.date,
                time: appt.time
            });
            if (!exists) {
                await Appointment.create(appt);
                console.log(`Created appointment for: ${appt.patientName}`);
            } else {
                console.log(`Appointment for ${appt.patientName} at ${appt.time} already exists.`);
            }
        }

        console.log("Appointment seeding completed successfully!");
        process.exit();
    } catch (error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
};

seedAppointments();
