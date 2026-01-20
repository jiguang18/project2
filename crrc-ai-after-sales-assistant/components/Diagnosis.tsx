import React, { useState, useRef } from 'react';
import { Camera, Upload, Send, Loader2, AlertTriangle, FileText, CheckCircle, ArrowRight, Wrench, CreditCard, Activity } from 'lucide-react';
import { diagnoseFault } from '../services/geminiService';
import { DiagnosisResult } from '../types';

const Diagnosis: React.FC = () => {
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDiagnose = async () => {
    if (!description && !image) return;
    setIsAnalyzing(true);
    setResult(null);
    
    // Simulate a minimum loading time for better UX perception of "thinking"
    const start = Date.now();
    const diagnosis = await diagnoseFault(description, image || undefined);
    const end = Date.now();
    
    const elapsed = end - start;
    if (elapsed < 1500) {
      await new Promise(r => setTimeout(r, 1500 - elapsed));
    }
    
    setResult(diagnosis);
    setIsAnalyzing(false);
  };

  const clearAll = () => {
    setDescription('');
    setImage(null);
    setResult(null);
  };

  return (
    <div className="p-6 h-full flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-bold text-slate-800">Intelligent Fault Diagnosis</h2>
           <p className="text-slate-500">Powered by Gemini 3.0 • Multi-modal Analysis</p>
        </div>
        {result && (
          <button onClick={clearAll} className="text-sm px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 text-slate-600 transition">
            New Diagnosis
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
        {/* Input Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col h-full">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <FileText size={20} className="text-blue-500"/>
            Fault Description
          </h3>
          
          <div className="space-y-4 flex-grow">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Detailed Observation</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the fault symptoms, error codes, or abnormal sounds..."
                className="w-full h-40 p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Evidence (Photo/Video)</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition
                  ${image ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50'}
                `}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*"
                  onChange={handleImageUpload}
                />
                
                {image ? (
                  <div className="relative w-full h-48">
                    <img src={image} alt="Preview" className="w-full h-full object-contain rounded-md" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition rounded-md text-white font-medium">
                      Change Image
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="bg-white p-3 rounded-full shadow-sm mb-3">
                      <Camera className="text-slate-400" size={24} />
                    </div>
                    <p className="text-slate-600 font-medium">Click to upload or drag & drop</p>
                    <p className="text-xs text-slate-400 mt-1">Supports JPG, PNG, HEIC</p>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6">
            <button 
              onClick={handleDiagnose}
              disabled={isAnalyzing || (!description && !image)}
              className={`w-full py-3 rounded-lg flex items-center justify-center font-semibold text-white transition shadow-md
                ${isAnalyzing || (!description && !image) ? 'bg-slate-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}
              `}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="animate-spin mr-2" size={20} />
                  Analyzing Fault Data...
                </>
              ) : (
                <>
                  <Send className="mr-2" size={20} />
                  Start AI Diagnosis
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 overflow-y-auto">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <CheckCircle size={20} className="text-green-500"/>
            Diagnosis Results
          </h3>

          {!result && !isAnalyzing && (
            <div className="h-64 flex flex-col items-center justify-center text-slate-400 border border-dashed border-slate-200 rounded-lg">
              <Activity className="mb-2 opacity-50" size={48} />
              <p>Waiting for input data...</p>
            </div>
          )}

          {isAnalyzing && (
            <div className="space-y-4 animate-pulse">
               <div className="h-8 bg-slate-100 rounded w-3/4"></div>
               <div className="h-4 bg-slate-100 rounded w-1/2"></div>
               <div className="h-32 bg-slate-100 rounded w-full mt-4"></div>
               <div className="h-12 bg-slate-100 rounded w-full"></div>
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-fade-in-up">
              {/* Header Card */}
              <div className={`p-4 rounded-lg border-l-4 ${
                  result.severity === 'Critical' ? 'bg-red-50 border-red-500' :
                  result.severity === 'High' ? 'bg-orange-50 border-orange-500' :
                  'bg-blue-50 border-blue-500'
                }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-lg text-slate-900">{result.faultType}</h4>
                    <p className="text-sm text-slate-600 mt-1">Severity: <span className="font-medium uppercase">{result.severity}</span></p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-slate-800">{result.confidence}%</div>
                    <div className="text-xs text-slate-500">Confidence Match</div>
                  </div>
                </div>
              </div>

              {/* Analysis */}
              <div>
                <h5 className="font-semibold text-slate-800 mb-2">Root Cause Analysis</h5>
                <p className="text-slate-600 leading-relaxed text-sm bg-slate-50 p-3 rounded border border-slate-100">
                  {result.rootCause}
                </p>
              </div>

              {/* Solution Steps */}
              <div>
                <h5 className="font-semibold text-slate-800 mb-2 flex items-center gap-2">
                   <Wrench size={16} /> Recommended Solutions
                </h5>
                <ol className="list-decimal list-inside space-y-2 text-sm text-slate-700 bg-white border border-slate-100 rounded-lg p-3">
                  {result.solutionSteps.map((step, idx) => (
                    <li key={idx} className="pl-2 border-b border-slate-50 last:border-0 py-2">{step}</li>
                  ))}
                </ol>
              </div>

              {/* Parts & Cost */}
              <div>
                <h5 className="font-semibold text-slate-800 mb-2">Spare Parts & Estimates</h5>
                <div className="border border-slate-200 rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-slate-500">
                      <tr>
                        <th className="px-4 py-2 text-left">Part Name</th>
                        <th className="px-4 py-2 text-right">Est. Cost (CNY)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.requiredParts.map((part, i) => (
                        <tr key={i} className="border-t border-slate-100">
                          <td className="px-4 py-2 text-slate-700">{part.name}</td>
                          <td className="px-4 py-2 text-right font-mono">¥{part.cost.toLocaleString()}</td>
                        </tr>
                      ))}
                      <tr className="bg-slate-50 font-bold border-t border-slate-200">
                        <td className="px-4 py-3 text-slate-800">Total Estimate</td>
                        <td className="px-4 py-3 text-right text-blue-600">¥{result.estimatedCost.toLocaleString()}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Expert / Finance Linkage */}
              <div className="flex gap-3 mt-4">
                 {result.isExpertNeeded && (
                    <button className="flex-1 bg-slate-800 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-slate-900 flex items-center justify-center gap-2">
                       Connect to Expert
                    </button>
                 )}
                 {result.estimatedCost > 5000 && (
                   <button className="flex-1 bg-indigo-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center justify-center gap-2">
                      <CreditCard size={16} />
                      Apply for Finance
                   </button>
                 )}
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Diagnosis;