import mongoose from "mongoose";

const categorySchema = mongoose.Schema(
    {
        minor: {
            type: Boolean,
            required: true,
        },
        major: {
            type: Boolean,
            required: true,
        },
    },
    { timestamps: true },
);

export const Category = mongoose.model("Category",categorySchema);