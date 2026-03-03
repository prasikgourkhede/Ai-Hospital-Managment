import React, { useState } from 'react';
import './SymptomCheck.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const SymptomChecker = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Input, 2: Analysis, 3: Medicine Suggestions, 4: Medicine Report
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [input3, setInput3] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleInitialAnalysis = async () => {
    if (input1 && input2 && input3) {
      setIsAnalyzing(true);
      
      try {
        const response = await axios.post(
          'http://localhost:3000/analyz/ai-symtomp',
          {
            symptom1: input1,
            symptom2: input2,
            detailDescription: input3
          },
          {
            withCredentials: true,
            headers: {
              'Content-Type': 'application/json'
            }
          }
        );
        
        setAnalysisResult(response.data);
        console.log(response.data);
        setStep(2);
      } catch (error) {
        console.error('Analysis failed:', error.response?.data || error.message);
        alert(error.response?.data?.message || 'Analysis failed. Please try again.');
      } finally {
        setIsAnalyzing(false);
      }
    }
  };

  const doctorNote = (
    <div className="doctor-note">
      <p>⚠️ <strong>Important:</strong> Doctor se jarur salah lein. Ye sirf sujhav hai, professional medical advice ka substitute nahi hai.</p>
    </div>
  );

  return (
    <div className="checker-container">
      <div className="checker-card">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>
        
        {/* STEP 1: THREE INPUTS */}
        {step === 1 && (
          <div className="fade-in">
            <h2 className="step-title">How are you feeling?</h2>
            <p className="step-sub">Please fill all the fields below.</p>
            <form className='form-tag' onSubmit={(e) => { e.preventDefault(); handleInitialAnalysis(); }}>
              <input 
                className='input-tag' 
                type="text" 
                placeholder='Enter your symptoms' 
                value={input1}
                onChange={(e) => setInput1(e.target.value)}
                required
                disabled={isAnalyzing}
              />
              <input 
                className='input-tag' 
                type="text" 
                placeholder='How many days' 
                value={input2}
                onChange={(e) => setInput2(e.target.value)}
                required
                disabled={isAnalyzing}
              />
              <input 
                className='input-tag' 
                type="text" 
                placeholder='Additional details (age, severity, etc.)' 
                value={input3}
                onChange={(e) => setInput3(e.target.value)}
                required
                disabled={isAnalyzing}
              />
              <button 
                type="submit"
                className="analyze-btn" 
                disabled={!input1 || !input2 || !input3 || isAnalyzing}
              >
                {isAnalyzing ? 'ANALYZING...' : 'ANALYZE SYMPTOMS'}
              </button>
            </form>
            {doctorNote}
          </div>
        )}

        {/* STEP 2: ANALYSIS PAGE WITH ANALYZE BUTTON */}
        {step === 2 && (
  <div className="analysis-page fade-in">

    {/* ✅ Show loader only if still analyzing */}
    {isAnalyzing ? (
      <div className="loading-state">
        <div className="ai-loader"></div>
        <h3>Analyzing your symptoms...</h3>
      </div>
    ) : (
      <>
        <div className="results-state">
          <h3>Analysis Complete</h3>

          {/* ✅ ACTUAL RESPONSE RENDERING */}
          <div className="analysis-result-box">
            <h4>AI Diagnosis:</h4>
            <p>
              {analysisResult?.disease?.diseaseAnalyze}
            </p>
          </div>

          <div className="symptom-summary">
            <h4>Your Input Summary:</h4>
            <p><strong>Symptoms:</strong> {input1}</p>
            <p><strong>Duration:</strong> {input2}</p>
            <p><strong>Additional Info:</strong> {input3}</p>
          </div>
        </div>
      </>
    )}

    {doctorNote}
  </div>
)}

      </div>
    </div>
  );
};

export default SymptomChecker;