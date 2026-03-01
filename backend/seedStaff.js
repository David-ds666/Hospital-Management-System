import mongoose from "mongoose";
import User from "./models/User.js";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();

const seedStaff = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for seeding...");

        const hashedPassword123 = await bcrypt.hash("password123", 10);
        const davidPassword = await bcrypt.hash("123qwe", 10);

        const additionalStaff = [
            { name: "David Admin", email: "david.ds@hospital.com", password: davidPassword, role: "admin" },
            { name: "Dr. Gregory House", email: "house@hospital.com", password: hashedPassword123, role: "doctor" },
            { name: "Dr. Neeraj Kumar", email: "neeraj@hospital.com", password: hashedPassword123, role: "doctor" },
            { name: "Nurse Jasmeen Kaur", email: "jasmeen@hospital.com", password: hashedPassword123, role: "nurse" },
            { name: "Dr. Perry Cox", email: "cox@hospital.com", password: hashedPassword123, role: "doctor" },
            { name: "Dr. James Wilson", email: "wilson@hospital.com", password: hashedPassword123, role: "doctor" },
            { name: "Nurse Ratched", email: "ratched@hospital.com", password: hashedPassword123, role: "nurse" },
            { name: "Admin Vishnu", email: "vishnu@hospital.com", password: hashedPassword123, role: "staff" },
            { name: "Admin Sarah", email: "sarah@hospital.com", password: hashedPassword123, role: "staff" }
        ];

        for (const staff of additionalStaff) {
            const user = await User.findOne({ email: staff.email });
            if (!user) {
                await User.create(staff);
                console.log(`Created ${staff.role}: ${staff.name}`);
            } else {
                user.password = staff.password;
                user.name = staff.name;
                user.role = staff.role;
                await user.save();
                console.log(`Updated ${staff.role}: ${staff.name}`);
            }
        }

        console.log("Seeding completed successfully!");
        process.exit();
    } catch (error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
};

seedStaff();
