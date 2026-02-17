import mongoose from "mongoose";

const analyzeDiseasSchema = new mongoose.Schema({
  symptoms: {
    symptom1: {
      type: String,
      trim: true,
    },
    symptom2: {
      type: String,
      trim: true
    },
    detailDescription: {
      type: String,
      trim: true,
    },
  },
  diseaseAnalyze: {
    type: String,
    trim: true,
  },
});

const analyzeDiseasModel = mongoose.model("Disease", analyzeDiseasSchema);

export default analyzeDiseasModel;