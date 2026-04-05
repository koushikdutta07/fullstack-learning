import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        userName: {
            type: String,
            required: true,
            lowercase: true,
            unique: true,
        },
        userEmail: {
            type: String,
            required: true,
            lowercase: true,
            unique: true,
        },
        userAge: {
            type: Number,
            default: 0,
        },
        pfp: {
            type: String,
        },
        userType: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
        },
        userMood: {
            type: String,
            enum : ["Happy", "Normal", "Sad"],
            default: "Normal"
        }
    },
    { timestamps: true },
);

export const User = mongoose.model("User", userSchema);
