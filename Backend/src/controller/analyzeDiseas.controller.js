import { createDisease } from "../dao/analyzeDiseas.dao.js";
import { createImageAi } from "../dao/imageAi.dao.js";
import { aiChatbot, aiTextGeneration, generateCaption } from "../services/ai.service.js";
import { uploadfile } from "../services/storage.service.js";
import {v4 as uuidv4} from "uuid";


export async function analyzeDiseasController(req, res) {
    try {
      const { symptom1, symptom2, detailDescription } = req.body;
  
      const aiInput = `
  Patient symptoms:
  - Symptom 1: ${symptom1}
  - Symptom 2: ${symptom2}
  
  Detailed description:
  ${detailDescription}
  `;
  
      const diseaseAnalyze = await aiTextGeneration(aiInput);
  
      const disease = await createDisease({
        symptom1,
        symptom2,
        detailDescription,
        diseaseAnalyze,
      });
  
      return res.status(201).json({
        message: "Disease analysed successfully",
        disease,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal server error" });
    }
  }
  

  export async function imageAiController(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({
          message: "Image file required"
        });
      }
  
      const [file, caption] = await Promise.all([
        uploadfile(req.file, uuidv4()),
        generateCaption(req.file)
      ]);
  
      const post = await createImageAi({
        url: file.url,
        caption,
        user: req.user._id
      });
  
      res.status(201).json({
        message: "Post created successfully",
        post,
        caption
      });
  
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal server error" });
    }
  }





export async function createAiChatController(req, res) {
  try {
    const { inputText, sessionId } = req.body;
    const user = req.user._id;

    const aiReply = await aiChatbot(
      user,
      sessionId,
      inputText
    );

    res.status(200).json({
      success: true,
      reply: aiReply
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}
