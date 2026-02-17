import analyzeDiseasModel from "../model/analyzeDiseas.model.js";

export async function createDisease(data) {
  const {
    symptom1,
    symptom2,
    detailDescription,
    diseaseAnalyze,
  } = data;

  return await analyzeDiseasModel.create({
    symptoms: {
      symptom1,
      symptom2,
      detailDescription,
    },
    diseaseAnalyze,
  });
}

export async function findOneDisease(query) {
  return await analyzeDiseasModel.findOne(query);
}

export async function findDiseases(query) {
  return await analyzeDiseasModel.find(query);
}