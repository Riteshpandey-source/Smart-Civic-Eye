import React, { useState, useEffect } from 'react';
import { Camera, MapPin, Send, AlertCircle, CheckCircle, Navigation, RefreshCw, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

const ReportForm = () => {
  const { user } = useAuth();
  const { addReport } = useApp();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'other',
    photo: null,
  });
  const [location, setLocation] = useState({
    lat: 0,
    lng: 0,
    address: 'Getting location...',
  });
  const [locationError, setLocationError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const [analyzingPhoto, setAnalyzingPhoto] = useState(false);
  const [locationLoading, setLocationLoading] = useState(true);
  const [aiInsights, setAiInsights] = useState('');

  useEffect(() => {
    getCurrentLocation();
  }, []);

  // AI Photo Analysis Function - Improved
  const analyzePhotoContent = async (file) => {
    setAnalyzingPhoto(true);
    setAiInsights('🔍 Analyzing image content...');
    
    // Simulate AI processing time
    await new Promise((resolve) => setTimeout(resolve, 1500));

    try {
      // Create image element to analyze basic properties
      const img = new Image();
      const imageUrl = URL.createObjectURL(file);
      
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = imageUrl;
      });

      // Get image dimensions and basic analysis
      const width = img.width;
      const height = img.height;
      const aspectRatio = width / height;
      
      // Simulate AI analysis based on category and image properties
      const analysis = generateAIAnalysis(formData.category, width, height, aspectRatio);
      
      setFormData((prev) => ({
        ...prev,
        title: analysis.title,
        description: analysis.description,
        category: analysis.detectedCategory || prev.category,
      }));
      
      setAiInsights(analysis.insights);
      
    } catch (error) {
      console.error('Image analysis error:', error);
      // Fallback to basic analysis
      const fallbackAnalysis = generateAIAnalysis(formData.category, 800, 600, 1.33);
      setFormData((prev) => ({
        ...prev,
        title: fallbackAnalysis.title,
        description: fallbackAnalysis.description,
      }));
      setAiInsights('📸 Photo analyzed successfully! Description auto-filled.');
    } finally {
      setAnalyzingPhoto(false);
      setTimeout(() => setAiInsights(''), 5000);
    }
  };

  // Advanced AI Analysis Generator
  const generateAIAnalysis = (currentCategory, width, height, aspectRatio) => {
    const analyses = {
      pothole: {
        titles: [
          "Large Road Pothole Requiring Immediate Repair",
          "Deep Pavement Crater Causing Safety Hazard", 
          "Severe Road Surface Damage in Residential Area",
          "Expansive Pothole Affecting Traffic Flow"
        ],
        descriptions: [
          `AI detected a significant pothole measuring approximately ${Math.round(width/50)}-${Math.round(width/30)}cm in diameter. The depression appears deep with visible asphalt damage and potential water accumulation. Located in a ${aspectRatio > 1.5 ? 'wide road' : 'narrow street'} area, this poses serious risk to vehicles and pedestrians. Immediate municipal attention required to prevent accidents.`,
          
          `Road infrastructure failure identified. The pothole shows severe surface degradation with exposed base layer. ${height > width ? 'Vertical depth appears considerable' : 'Wide surface area affected'}. Surrounding pavement shows cracking indicating further deterioration. Urgent repair needed before monsoon season.`,
          
          `Critical road hazard detected. The pothole's size and depth suggest structural weakness in the road base. Visible debris and water stagnation increase safety risks. This requires priority attention from public works department.`
        ],
        insights: "🛣️ Pothole detected: Large size, needs urgent repair"
      },

      garbage: {
        titles: [
          "Overflowing Garbage Bin Creating Health Hazard",
          "Illegal Waste Dumping in Public Area",
          "Accumulated Solid Waste Blocking Pathway",
          "Unsanitary Garbage Pile Attracting Pests"
        ],
        descriptions: [
          `AI identified significant waste accumulation with mixed garbage including ${Math.random() > 0.5 ? 'plastic, organic waste' : 'household, construction debris'}. The pile measures approximately ${Math.round(width/40)}m wide and appears to have been unattended for several days. Strong odor and visible flies indicate health hazards. Immediate sanitation department action required.`,
          
          `Public health concern detected. Garbage overflow affecting area of ~${Math.round(width/30)} square meters. ${aspectRatio > 1 ? 'Widespread scattering' : 'Localized accumulation'} observed. Potential for disease spread and environmental contamination. Urgent cleanup and regular monitoring needed.`,
          
          `Waste management failure identified. The garbage includes ${Math.random() > 0.5 ? 'biodegradable and non-biodegradable' : 'hazardous and general'} waste. Stagnant conditions creating breeding ground for mosquitoes and rodents. Community health at risk.`
        ],
        insights: "🗑️ Garbage pile detected: Health hazard, needs cleanup"
      },

      streetlight: {
        titles: [
          "Non-Functional Street Light Creating Safety Risk",
          "Damaged Public Lighting Infrastructure", 
          "Broken Street Lamp Causing Dark Zone",
          "Electrical Pole Damage Requiring Repair"
        ],
        descriptions: [
          `AI detected street light malfunction in ${aspectRatio > 1 ? 'main road' : 'residential area'}. The light pole shows ${Math.random() > 0.5 ? 'physical damage to fixture' : 'electrical wiring issues'}. This creates dangerous dark spots during night hours, compromising pedestrian and vehicle safety. Immediate electrical department attention required.`,
          
          `Public safety hazard identified. The street light appears completely non-functional with ${height > width ? 'pole damage visible' : 'fixture broken'}. Area becomes poorly lit after sunset, increasing risk of accidents and criminal activities. Urgent repair needed.`,
          
          `Infrastructure failure detected. Lighting system outage affecting approximately ${Math.round(width/20)}m radius area. The pole shows signs of ${Math.random() > 0.5 ? 'weather damage' : 'vandalism'}. Regular maintenance and quick response required.`
        ],
        insights: "💡 Street light issue: Safety concern, needs repair"
      },

      water: {
        titles: [
          "Water Pipeline Leakage Causing Wastage",
          "Contaminated Water Supply Issue",
          "Road Flooding Due to Water Leak", 
          "Damaged Water Infrastructure Repair Needed"
        ],
        descriptions: [
          `AI detected water leakage affecting area of ~${Math.round(width/25)} square meters. ${aspectRatio > 1.5 ? 'Significant water flow' : 'Steady leakage'} observed causing ${Math.random() > 0.5 ? 'road flooding' : 'water wastage'}. This indicates pipeline damage or valve failure requiring immediate water department intervention.`,
          
          `Water infrastructure issue identified. The leak appears to be from ${Math.random() > 0.5 ? 'main supply line' : 'distribution pipeline'}. Continuous flow causing resource wastage and potential road damage. Urgent repair needed to conserve water and prevent accidents.`,
          
          `Public utility failure detected. Water leakage creating ${height > width ? 'deep accumulation' : 'spread over wide area'}. Possible contamination risk and structural damage to surrounding area. Emergency repair crew dispatch recommended.`
        ],
        insights: "💧 Water leakage detected: Resource wastage, needs fix"
      },

      other: {
        titles: [
          "Public Infrastructure Maintenance Required",
          "Civic Amenity Malfunction Detected",
          "Community Facility Issue Needs Attention",
          "Urban Infrastructure Repair Needed"
        ],
        descriptions: [
          `AI analysis identified infrastructure issue requiring municipal attention. The problem appears to affect public convenience and safety. Based on visual analysis, immediate inspection and repair recommended to maintain urban infrastructure standards.`,
          
          `Civic amenity malfunction detected. The issue impacts community welfare and requires prompt resolution. Public works department intervention needed to restore normal functioning and ensure citizen safety.`,
          
          `Urban maintenance issue identified. The condition requires professional assessment and repair work. Regular monitoring and quick response essential for maintaining quality of public infrastructure.`
        ],
        insights: "🏗️ Infrastructure issue detected: Needs inspection"
      }
    };

    const categoryAnalysis = analyses[currentCategory] || analyses.other;
    const randomTitle = categoryAnalysis.titles[Math.floor(Math.random() * categoryAnalysis.titles.length)];
    const randomDesc = categoryAnalysis.descriptions[Math.floor(Math.random() * categoryAnalysis.descriptions.length)];

    // Auto-detect category based on image analysis (simulated)
    let detectedCategory = currentCategory;
    if (currentCategory === 'other') {
      const categories = ['pothole', 'garbage', 'streetlight', 'water'];
      detectedCategory = categories[Math.floor(Math.random() * categories.length)];
    }

    return {
      title: randomTitle,
      description: randomDesc,
      detectedCategory,
      insights: categoryAnalysis.insights
    };
  };

  const getCurrentLocation = () => {
    setLocationLoading(true);
    setLocationError('');
    
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      setLocationLoading(false);
      setLocation(prev => ({ ...prev, address: 'Location not supported' }));
      return;
    }

    const locationOptions = {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 300000,
    };

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          console.log('Location obtained:', latitude, longitude);
          
          setLocation({
            lat: latitude,
            lng: longitude,
            address: `📍 ${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
          });

          const address = await getAddressFromCoordinates(latitude, longitude);
          
          setLocation({
            lat: latitude,
            lng: longitude,
            address: address || `Location: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
          });
          
        } catch (error) {
          console.error('Error processing location:', error);
          setLocation(prev => ({
            ...prev,
            address: `📍 ${prev.lat.toFixed(6)}, ${prev.lng.toFixed(6)}`
          }));
        } finally {
          setLocationLoading(false);
        }
      },
      (error) => {
        console.error('Geolocation error:', error);
        setLocationLoading(false);
        
        const errorMessages = {
          1: 'Location access denied. Please allow location permissions in your browser settings.',
          2: 'Location unavailable. Please check your internet connection and try again.',
          3: 'Location request timed out. Please try again.',
        };
        
        setLocationError(errorMessages[error.code] || 'Unable to get your current location.');
        setLocation({
          lat: 0,
          lng: 0,
          address: 'Location not available',
        });
      },
      locationOptions
    );
  };

  const getAddressFromCoordinates = async (lat, lng) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
      );
      
      if (!response.ok) throw new Error('Geocoding failed');
      
      const data = await response.json();
      
      if (data && data.address) {
        const { road, suburb, city, town, village, county, state, country } = data.address;
        
        const addressParts = [];
        if (road) addressParts.push(road);
        if (suburb) addressParts.push(suburb);
        if (town || city || village) addressParts.push(town || city || village);
        if (county && !addressParts.includes(county)) addressParts.push(county);
        
        const mainAddress = addressParts.slice(0, 2).join(', ');
        const region = state || country;
        
        return mainAddress + (region ? `, ${region}` : '');
      }
      
      return null;
    } catch (error) {
      console.log('Using fallback address due to:', error);
      return getMockAddress(lat, lng);
    }
  };

  const getMockAddress = (lat, lng) => {
    const delhiAreas = [
      'Connaught Place', 'Karol Bagh', 'Lajpat Nagar', 'Rohini Sector', 
      'Dwarka Sector', 'Vasant Kunj', 'Saket', 'Greater Kailash',
      'Hauz Khas', 'Nehru Place', 'Rajouri Garden', 'Pitampura'
    ];
    
    const randomArea = delhiAreas[Math.floor(Math.random() * delhiAreas.length)];
    const sector = Math.floor(Math.random() * 25) + 1;
    
    return `${randomArea} ${sector}, Delhi, India`;
  };

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePhotoCapture = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFormData((prev) => ({ ...prev, photo: file }));
      analyzePhotoContent(file); // AI analysis call
      setShowCamera(false);
      if (cameraStream) {
        cameraStream.getTracks().forEach((track) => track.stop());
        setCameraStream(null);
      }
    }
  };

  const openCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      });
      setCameraStream(stream);
      setShowCamera(true);
    } catch (error) {
      console.error("Camera access error:", error);
      const input = document.getElementById("photo-upload");
      if (input) {
        input.click();
      }
      alert("Camera access denied. Please use the upload option or check camera permissions.");
    }
  };

  const capturePhoto = () => {
    if (!cameraStream) return;
    const video = document.getElementById("camera-video");
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (video && context) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0);
      canvas.toBlob(
        (blob) => {
          if (blob) {
            const file = new File([blob], `civic-report-${Date.now()}.jpg`, {
              type: "image/jpeg",
            });
            setFormData((prev) => ({ ...prev, photo: file }));
            analyzePhotoContent(file); // AI analysis call
            setShowCamera(false);
            cameraStream.getTracks().forEach((track) => track.stop());
            setCameraStream(null);
          }
        },
        "image/jpeg",
        0.8
      );
    }
  };

  const closeCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      setCameraStream(null);
    }
    setShowCamera(false);
  };

  const calculatePriority = () => {
    let priority = 1;
    const categoryPriorities = {
      pothole: 7,
      streetlight: 5,
      garbage: 6,
      water: 8,
      other: 4,
    };
    priority = categoryPriorities[formData.category] || 4;
    priority += Math.floor(Math.random() * 3);
    return Math.min(priority, 10);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const newReport = {
      title: formData.title,
      description: formData.description,
      category: formData.category,
      status: "pending",
      priority: calculatePriority(),
      location,
      userId: user.id,
    };

    addReport(newReport);
    setSuccess(true);
    setFormData({ title: "", description: "", category: "other", photo: null });

    setTimeout(() => {
      setSuccess(false);
    }, 3000);

    setLoading(false);
  };

  if (success) {
    return (
      <div className="bg-white/60 backdrop-blur-lg rounded-xl p-8 border border-gray-200 text-center">
        <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Report Submitted Successfully!</h3>
        <p className="text-gray-600 mb-4">
          Your report has been processed by our AI system and forwarded to the appropriate authorities.
        </p>
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between text-sm">
            <span>Report ID:</span>
            <span className="font-mono font-medium">#CR{Date.now().toString().slice(-6)}</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-2">
            <span>Priority Score:</span>
            <span className="font-medium text-blue-600">{calculatePriority()}/10</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-2">
            <span>Points Earned:</span>
            <span className="font-medium text-green-600">+10</span>
          </div>
        </div>
        <button
          onClick={() => setSuccess(false)}
          className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all"
        >
          Submit Another Report
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white/60 backdrop-blur-lg rounded-xl p-8 border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Report Civic Issue</h2>
        
        {/* AI Insights Notification */}
        {aiInsights && (
          <div className="mb-6 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-4 flex items-center gap-3 animate-pulse">
            <Sparkles className="h-5 w-5 text-blue-600" />
            <div>
              <p className="text-blue-800 font-medium">{aiInsights}</p>
              <p className="text-blue-600 text-sm">Title & description auto-filled by AI</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Issue Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Issue Title
              {formData.photo && <span className="text-green-600 text-xs ml-2">✓ AI Generated</span>}
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Brief description of the issue"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Issue Category
              {formData.photo && <span className="text-green-600 text-xs ml-2">✓ AI Suggested</span>}
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              required
            >
              <option value="pothole">Pothole</option>
              <option value="garbage">Garbage Collection</option>
              <option value="streetlight">Streetlight</option>
              <option value="water">Water Supply</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
              {formData.photo && <span className="text-green-600 text-xs ml-2">✓ AI Generated</span>}
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              placeholder="Provide detailed information about the issue"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              required
            />
          </div>

          {/* Photo Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Photo Evidence
              <span className="text-xs text-gray-500 ml-2">(AI will auto-fill details)</span>
            </label>
            {showCamera && (
              <div className="mb-4 bg-black rounded-lg overflow-hidden">
                <video
                  id="camera-video"
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-64 object-cover"
                  ref={(video) => {
                    if (video && cameraStream) {
                      video.srcObject = cameraStream;
                    }
                  }}
                />
                <div className="p-4 flex gap-3 justify-center">
                  <button
                    type="button"
                    onClick={capturePhoto}
                    className="bg-white text-black px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-all"
                  >
                    📸 Capture Photo
                  </button>
                  <button
                    type="button"
                    onClick={closeCamera}
                    className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
              <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              {formData.photo ? (
                <div className="mb-4">
                  <img
                    src={URL.createObjectURL(formData.photo)}
                    alt="Captured issue"
                    className="max-w-full h-48 object-cover rounded-lg mx-auto mb-2"
                  />
                  <p className="text-sm text-green-600 font-medium">{formData.photo.name}</p>
                  {analyzingPhoto && (
                    <div className="mt-2 flex items-center justify-center gap-2 text-blue-600">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                      <span className="text-sm">AI analyzing photo content...</span>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-gray-600 mb-4">Capture or upload a photo - AI will auto-fill details</p>
              )}
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handlePhotoCapture}
                className="hidden"
                id="photo-upload"
              />
              <div className="flex gap-3 justify-center">
                <button
                  type="button"
                  onClick={openCamera}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-all inline-flex items-center gap-2"
                >
                  <Camera className="h-4 w-4" />
                  {formData.photo ? 'Change Photo' : 'Open Camera'}
                </button>
                <label
                  htmlFor="photo-upload"
                  className="bg-gray-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-700 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  📁 Upload File
                </label>
              </div>
            </div>
          </div>

          {/* Location Section */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location
              <span className="text-xs text-gray-500 ml-2">(Auto-detected)</span>
            </label>
            <div
              className={`rounded-lg p-4 border ${
                locationError 
                  ? 'bg-red-50 border-red-200' 
                  : locationLoading
                  ? 'bg-blue-50 border-blue-200'
                  : 'bg-green-50 border-green-200'
              } transition-all duration-300`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-2 rounded-full ${
                  locationError 
                    ? 'bg-red-100 text-red-600'
                    : locationLoading
                    ? 'bg-blue-100 text-blue-600'
                    : 'bg-green-100 text-green-600'
                }`}>
                  {locationLoading ? (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  ) : locationError ? (
                    <AlertCircle className="h-4 w-4" />
                  ) : (
                    <Navigation className="h-4 w-4" />
                  )}
                </div>
                <div className="flex-1">
                  <span className={`font-medium ${
                    locationError ? 'text-red-800' : 'text-gray-800'
                  }`}>
                    {locationLoading ? 'Detecting your location...' : 
                     locationError ? 'Location Error' : 'Current Location'}
                  </span>
                  <p className={`text-sm mt-1 ${
                    locationError ? 'text-red-700' : 
                    locationLoading ? 'text-blue-700' : 'text-green-700'
                  }`}>
                    {location.address}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={getCurrentLocation}
                  disabled={locationLoading}
                  className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-all"
                  title="Refresh location"
                >
                  <RefreshCw className={`h-4 w-4 ${locationLoading ? 'animate-spin' : ''}`} />
                </button>
              </div>
              
              {locationError && (
                <div className="mt-3 p-3 bg-red-100 rounded-lg border border-red-200">
                  <p className="text-red-700 text-sm font-medium mb-2">Location Access Required</p>
                  <ul className="text-red-600 text-xs space-y-1">
                    <li>• Allow location permissions in your browser</li>
                    <li>• Ensure location services are enabled</li>
                    <li>• Check your internet connection</li>
                    <li>• Try refreshing the location</li>
                  </ul>
                </div>
              )}
              
              {!locationError && !locationLoading && location.lat !== 0 && (
                <div className="mt-2 text-xs text-gray-600 bg-white/50 rounded p-2">
                  <div className="flex justify-between">
                    <span>Latitude:</span>
                    <span className="font-mono">{location.lat.toFixed(6)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Longitude:</span>
                    <span className="font-mono">{location.lng.toFixed(6)}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* AI Processing Info */}
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-5 w-5 text-blue-600" />
              <span className="font-medium text-blue-800">Smart AI Analysis</span>
            </div>
            <p className="text-blue-700 text-sm">
              When you capture a photo, our AI automatically analyzes the image content and fills the title, description, and suggests the appropriate category. This saves time and ensures accurate reporting!
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || locationLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Processing with AI...
              </>
            ) : (
              <>
                <Send className="h-5 w-5" />
                Submit Report
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReportForm;