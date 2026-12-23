import mongoose from 'mongoose';

const { Schema } = mongoose;

// Parts inside an analysis do not need an id of their own.
const part = (fields) => new Schema(fields, { _id: false });

// Holds the result only. Never add the file, the file name or the full CV text here.
const analysisSchema = new Schema(
  {
    score: { type: Number, required: true, min: 0, max: 100 },
    summary: String,
    strengths: [String],
    weaknesses: [String],
    sections: [part({ name: String, score: Number, feedback: String })],
    missingSections: [String],
    recommendations: [part({ title: String, detail: String })],
    rewrites: [part({ section: String, original: String, improved: String, reason: String })],
    aiModel: String,
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    // Count a result as saved only once it is on disk, so a crash cannot lose it.
    writeConcern: { w: 'majority', j: true },
  }
);

export const Analysis = mongoose.model('Analysis', analysisSchema);
