const mongoose = require("mongoose");

const ReviewSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // Links this field directly to your User model collection
        required: [true, "A user ID is required to save a snippet"]
    },
    language: {
        type: String,
        required: [true, "Please specify the programming language"],
        enum: ["C", "C++", "Java", "Python", "JavaScript"] // Restricts input to your frontend dropdown options
    },
    code: {
        type: String,
        required: [true, "Code content cannot be empty"]
    },
    // You can also add placeholders here to store the AI results later!
    analysisResults: {
        bugs: { type: String, default: "" },
        security: { type: String, default: "" },
        suggestions: { type: String, default: "" },
        performance: { type: String, default: "" }
    }
}, {
    timestamps: true // Automatically generates and updates 'createdAt' and 'updatedAt' fields
});

module.exports = mongoose.model("Review", ReviewSchema);