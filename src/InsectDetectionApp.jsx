import React, { useState, useEffect } from 'react';
import { Wifi, Bug, Activity, Shield, Database, TrendingUp, CheckCircle, Phone, X, AlertTriangle, Zap } from 'lucide-react';

const InsectDetectionApp = () => {
 const [currentStep, setCurrentStep] = useState('connect');
 const [deviceCount, setDeviceCount] = useState('');
 const [sensorId, setSensorId] = useState('');
 const [isConnected, setIsConnected] = useState(false);
 const [detectedFrequencies, setDetectedFrequencies] = useState([]);
 const [analyzedInsects, setAnalyzedInsects] = useState([]);
 const [isDetecting, setIsDetecting] = useState(false);
 const [isAnalyzing, setIsAnalyzing] = useState(false);
 const [showGuidancePopup, setShowGuidancePopup] = useState(false);
 const [bestPesticide, setBestPesticide] = useState(null);

 const mockFrequencies = [
 { id: 1, frequency: 245, timestamp: '14:23', device: 'Sensor-01' },
 { id: 2, frequency: 178, timestamp: '14:25', device: 'Sensor-02' },
 { id: 3, frequency: 312, timestamp: '14:28', device: 'Sensor-01' },
 { id: 4, frequency: 254, timestamp: '14:30', device: 'Sensor-03' },
 { id: 5, frequency: 189, timestamp: '14:35', device: 'Sensor-02' },
 ];

 const mockInsects = [
 { id: 1, type: 'Mosquito', frequency: '230-400 Hz', count: 15, confidence: 94, pesticide: 'Pyrethroid-based spray', severity: 'High' },
 { id: 2, type: 'Fruit Fly', frequency: '165-180 Hz', count: 8, confidence: 87, pesticide: 'Spinosad insecticide', severity: 'Medium' },
 { id: 3, type: 'House Fly', frequency: '190-330 Hz', count: 12, confidence: 91, pesticide: 'Malathion spray', severity: 'High' },
 { id: 4, type: 'Aphid', frequency: '80-120 Hz', count: 22, confidence: 89, pesticide: 'Neem oil spray', severity: 'Medium' }
 ];

 const handleConnect = () => {
 if (deviceCount && sensorId) {
 setIsConnected(true);
 setCurrentStep('detecting');
 startFrequencyDetection();
 }
 };

 const startFrequencyDetection = () => {
 setIsDetecting(true);
 setTimeout(() => {
 setDetectedFrequencies(mockFrequencies);
 setIsDetecting(false);
 setCurrentStep('monitoring');
 }, 4000);
 };

 const startDailyAnalysis = () => {
 setIsAnalyzing(true);
 setCurrentStep('analyzing');
 setTimeout(() => {
 setAnalyzedInsects(mockInsects);
 setIsAnalyzing(false);
 setCurrentStep('results');
 // Determine best pesticide
 const pesticides = {};
 mockInsects.forEach(insect => {
 if (insect.pesticide !== 'Neem oil spray') {
 pesticides[insect.pesticide] = (pesticides[insect.pesticide] || 0) + insect.count;
 }
 });
 const best = Object.entries(pesticides).reduce((a, b) => a[1] > b[1] ? a : b);
 setBestPesticide({ name: best[0], effectiveness: best[1] });
 }, 3000);
 };

 const showGuidance = () => {
 setShowGuidancePopup(true);
 };

 const resetApp = () => {
 setCurrentStep('connect');
 setDeviceCount('');
 setSensorId('');
 setIsConnected(false);
 setDetectedFrequencies([]);
 setAnalyzedInsects([]);
 setIsDetecting(false);
 setIsAnalyzing(false);
 setBestPesticide(null);
 };

 return (
 <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
 {/* Header */}
 <div className="bg-white shadow-sm border-b-2 border-green-200">
 <div className="max-w-4xl mx-auto px-6 py-4">
 <div className="flex items-center space-x-3">
 <Bug className="w-8 h-8 text-green-600" />
 <h1 className="text-2xl font-bold text-green-800">Farmer Net</h1>
 <span className="text-sm text-green-600 bg-green-100 px-2 py-1 rounded-full">
 Smart Pest Detection for Farmers
 </span>
 </div>
 </div>
 </div>

 <div className="max-w-4xl mx-auto px-6 py-8">
 {/* Connection Step */}
 {currentStep === 'connect' && (
 <div className="bg-white rounded-xl shadow-lg p-8">
 <div className="text-center mb-8">
 <Wifi className="w-16 h-16 text-green-600 mx-auto mb-4" />
 <h2 className="text-2xl font-bold text-gray-800 mb-2">Connect Your Field Sensors</h2>
 <p className="text-gray-600">Enter your device details to start monitoring your farm</p>
 </div>

 <div className="space-y-6 max-w-md mx-auto">
 <div>
 <label className="block text-sm font-medium text-gray-700 mb-2">
 Number of Devices Connected
 </label>
 <input
 type="number"
 value={deviceCount}
 onChange={(e) => setDeviceCount(e.target.value)}
 placeholder="Enter device count"
 className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none"
 />
 </div>

 <div>
 <label className="block text-sm font-medium text-gray-700 mb-2">
 Unique Sensor ID
 </label>
 <input
 type="text"
 value={sensorId}
 onChange={(e) => setSensorId(e.target.value)}
 placeholder="Enter sensor ID (e.g., WB-001)"
 className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none"
 />
 </div>

 <button
 onClick={handleConnect}
 disabled={!deviceCount || !sensorId}
 className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
 >
 Connect to Wingbeats Cloud
 </button>
 </div>
 </div>
 )}

 {/* Frequency Detection Step */}
 {currentStep === 'detecting' && (
 <div className="bg-white rounded-xl shadow-lg p-8">
 <div className="text-center mb-6">
 <div className="w-16 h-16 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto mb-4"></div>
 <h2 className="text-2xl font-bold text-gray-800 mb-2">Detecting Wingbeat Frequencies...</h2>
 <p className="text-gray-600">Sensors are capturing insect wingbeat data from your field</p>
 </div>

 <div className="bg-green-50 border border-green-200 rounded-lg p-4">
 <div className="flex items-center justify-center space-x-2">
 <Zap className="w-5 h-5 text-green-600" />
 <span className="font-medium text-green-800">Live frequency detection in progress...</span>
 </div>
 </div>
 </div>
 )}

 {/* Monitoring Step */}
 {currentStep === 'monitoring' && (
 <div className="space-y-6">
 <div className="bg-white rounded-xl shadow-lg p-8">
 <div className="text-center mb-6">
 <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
 <Activity className="w-8 h-8 text-green-600" />
 </div>
 <h2 className="text-2xl font-bold text-gray-800 mb-2">Frequencies Detected!</h2>
 <p className="text-gray-600">Your sensors have captured wingbeat data throughout the day</p>
 </div>

 <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
 <h3 className="font-semibold text-blue-800 mb-3">Today's Frequency Readings:</h3>
 <div className="space-y-2">
 {detectedFrequencies.map((freq) => (
 <div key={freq.id} className="flex justify-between items-center text-sm">
 <span className="text-blue-700">{freq.timestamp} - {freq.device}</span>
 <span className="font-mono bg-blue-100 px-2 py-1 rounded text-blue-800">{freq.frequency} Hz</span>
 </div>
 ))}
 </div>
 </div>

 <div className="text-center">
 <button
 onClick={startDailyAnalysis}
 className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
 >
 Analyze End-of-Day Results
 </button>
 </div>
 </div>
 </div>
 )}

 {/* Analysis Loading */}
 {currentStep === 'analyzing' && (
 <div className="bg-white rounded-xl shadow-lg p-8 text-center">
 <div className="w-16 h-16 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto mb-4"></div>
 <h2 className="text-2xl font-bold text-gray-800 mb-2">AI Analyzing Wingbeat Patterns...</h2>
 <p className="text-gray-600">Identifying insect species and calculating pesticide recommendations</p>
 </div>
 )}

 {/* Results Step */}
 {currentStep === 'results' && (
 <div className="space-y-6">
 <div className="bg-white rounded-xl shadow-lg p-8">
 <div className="text-center mb-8">
 <TrendingUp className="w-16 h-16 text-green-600 mx-auto mb-4" />
 <h2 className="text-2xl font-bold text-gray-800 mb-2">Daily Farm Analysis Complete</h2>
 <p className="text-gray-600">Here's what we found in your field today, farmer!</p>
 </div>

 {/* Best Pesticide Recommendation */}
 {bestPesticide && (
 <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-6 mb-6">
 <div className="flex items-center space-x-3 mb-3">
 <Shield className="w-6 h-6 text-orange-600" />
 <h3 className="text-xl font-bold text-orange-800">Best Pesticide Recommendation</h3>
 </div>
 <p className="text-orange-700 text-lg mb-2">
 <strong>{bestPesticide.name}</strong> - Most effective for your current pest situation
 </p>
 <p className="text-sm text-orange-600">
 This pesticide can eliminate approximately {bestPesticide.effectiveness} detected insects
 </p>
 </div>
 )}

 <div className="space-y-4 mb-8">
 {analyzedInsects.map((insect) => (
 <div key={insect.id} className="border-2 border-gray-100 rounded-lg p-6 hover:border-green-200 transition-colors">
 <div className="flex items-start justify-between mb-4">
 <div className="flex items-center space-x-3">
 <Bug className="w-6 h-6 text-green-600" />
 <div>
 <h3 className="font-bold text-gray-800 text-lg">{insect.type}</h3>
 <p className="text-sm text-gray-600">Frequency: {insect.frequency}</p>
 <p className="text-sm text-gray-600">Count detected: {insect.count} insects</p>
 </div>
 </div>
 <div className="text-right">
 <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium mb-2">
 {insect.confidence}% confident
 </div>
 <div className={`px-2 py-1 rounded-full text-xs font-medium ${
 insect.severity === 'High' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
 }`}>
 {insect.severity} Threat
 </div>
 </div>
 </div>

 <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
 <div className="flex items-center space-x-2 mb-2">
 <Shield className="w-5 h-5 text-blue-600" />
 <span className="font-medium text-blue-800">Recommended Treatment</span>
 </div>
 <p className="text-blue-700 text-sm">{insect.pesticide}</p>
 </div>
 </div>
 ))}
 </div>

 <div className="text-center space-y-4">
 <div className="bg-green-50 border border-green-200 rounded-lg p-6">
 <h3 className="font-bold text-green-800 mb-3">Need More Guidance?</h3>
 <p className="text-green-700 text-sm mb-4">
 Get expert advice on application rates, timing, and safety precautions for optimal pest control.
 </p>
 <button
 onClick={showGuidance}
 className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors mr-4"
 >
 Get Expert Guidance
 </button>
 </div>

 <button
 onClick={resetApp}
 className="bg-gray-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-700 transition-colors"
 >
 Start New Analysis
 </button>
 </div>
 </div>
 </div>
 )}
 </div>

 {/* Guidance Popup */}
 {showGuidancePopup && (
 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
 <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full">
 <div className="flex items-center justify-between mb-6">
 <h3 className="text-xl font-bold text-gray-800">Expert Assistance</h3>
 <button
 onClick={() => setShowGuidancePopup(false)}
 className="text-gray-500 hover:text-gray-700"
 >
 <X className="w-6 h-6" />
 </button>
 </div>

 <div className="space-y-4">
 <div className="bg-green-50 border border-green-200 rounded-lg p-4">
 <div className="flex items-center space-x-2 mb-3">
 <Phone className="w-5 h-5 text-green-600" />
 <span className="font-medium text-green-800">Contact Support</span>
 </div>
 <div className="space-y-2">
 <div>
 <p className="text-green-600 text-sm">Agricultural Helpline:</p>
 <p className="text-green-700 font-mono text-lg">1800-180-1551</p>
 </div>
 <div>
 <p className="text-green-600 text-sm">Wingbeats Office:</p>
 <p className="text-green-700 font-mono text-lg">8977679914</p>
 </div>
 </div>
 <p className="text-green-600 text-sm mt-2">24/7 Expert Support Available</p>
 </div>

 <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
 <div className="flex items-center space-x-2 mb-2">
 <AlertTriangle className="w-5 h-5 text-blue-600" />
 <span className="font-medium text-blue-800">Safety Guidelines</span>
 </div>
 <ul className="text-blue-700 text-sm space-y-1">
 <li>• Always wear protective equipment</li>
 <li>• Follow label instructions carefully</li>
 <li>• Apply during recommended weather conditions</li>
 <li>• Keep away from water sources</li>
 </ul>
 </div>

 <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
 <div className="flex items-center space-x-2 mb-2">
 <Database className="w-5 h-5 text-yellow-600" />
 <span className="font-medium text-yellow-800">Best Practices</span>
 </div>
 <ul className="text-yellow-700 text-sm space-y-1">
 <li>• Apply pesticides during early morning or evening hours</li>
 <li>• Use integrated pest management approach</li>
 <li>• Check soil moisture before treatment</li>
 <li>• Monitor pest population weekly for effectiveness</li>
 </ul>
 </div>
 </div>

 <button
 onClick={() => setShowGuidancePopup(false)}
 className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors mt-6"
 >
 Got It, Thanks!
 </button>
 </div>
 </div>
 )}
 </div>
 );
};

export default InsectDetectionApp;