import React, { useState } from 'react';
import './AiImage.css';
import axios from 'axios';

function AiImage() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
      setAnalysisResult(null);
    }
  };

  const analyzeHealth = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);

    try {
      const formData = new FormData();
      formData.append("image", selectedImage);

      const response = await axios.post(
        "http://localhost:3000/analyz/ai-image",
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      const backendData = response.data;

      const formattedResult = {
        summary: backendData.caption || backendData.summary || "AI analysis completed successfully.",
        // We're still receiving these but not displaying them
        // Keeping them in the data structure for potential future use
        condition: backendData.condition || "Medical Image Analysis",
        healthStatus: backendData.healthStatus || "Analyzed",
        confidence: backendData.confidence || 95,
        recommendations: backendData.recommendations || []
      };

      setAnalysisResult(formattedResult);

    } catch (error) {
      console.error("Analysis failed:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearAnalysis = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setAnalysisResult(null);
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
  };

  return (
    <div className="ai-health-container">
      <div className="hospital-ai-container">
        
        <div className="ai-health-header">
          <span className="clinic-badge">AI DIAGNOSTICS</span>
          <h1>Health Image Analysis</h1>
          <p>Upload a medical image for instant AI-powered health analysis</p>
        </div>

        <div className="ai-health-content">
          <div className="hospital-row">

            <div className="upload-section hospital-content">
              <div className="glass-lab-frame">
                <div className="upload-card scanner-container">
                  <div className="scanner-line"></div>
                  <div className="upload-area">
                    {!imagePreview ? (
                      <div className="upload-placeholder">
                        <div className="upload-icon">🏥</div>
                        <h3>Upload Medical Image</h3>
                        <p>JPG, PNG • Max 10MB</p>
                        <label htmlFor="health-upload" className="upload-btn">
                          Choose File
                        </label>
                        <input
                          id="health-upload"
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="file-input"
                        />
                      </div>
                    ) : (
                      <div className="image-preview">
                        <img src={imagePreview} alt="Health preview" />
                        <button onClick={clearAnalysis} className="clear-btn" aria-label="Remove image">
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {imagePreview && !analysisResult && (
                <button 
                  onClick={analyzeHealth} 
                  className="analyze-btn"
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? (
                    <>
                      <div className="spinner"></div>
                      Analyzing...
                    </>
                  ) : (
                    'Analyze Image'
                  )}
                </button>
              )}
            </div>

            <div className="results-wrapper hospital-content">
              {analysisResult ? (
                <div className="diagnostic-card">
                  <div className="lab-header">
                    <span className="lab-note">ANALYSIS COMPLETE</span>
                  </div>

                  <div className="results-header">
                    <h2>Analysis Results</h2>
                  </div>

                  <div className="results-content">
                    <div className="analysis-summary">
                      <h3>Summary</h3>
                      <p>{analysisResult.summary}</p>
                    </div>
                    
                    <div className="info-note">
                      <p>This analysis is for informational purposes only. Please consult with a qualified healthcare professional for medical advice.</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="diagnostic-card waiting-card">
                  <div className="lab-header">
                    <span className="lab-note">READY</span>
                  </div>
                  <div className="waiting-content">
                    <div className="upload-icon-large">🔬</div>
                    <h3>Ready for Analysis</h3>
                    <p>Upload an image to begin</p>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default AiImage;