import React, { useState, useEffect, useRef } from 'react';
import { 
  MapPin, 
  Filter, 
  Layers, 
  Navigation, 
  Maximize2,
  Minimize2,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Search,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons for different statuses
const createCustomIcon = (color) => {
  return new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });
};

// Component to handle map view changes
const MapController = ({ filteredReports, selectedCategory, searchQuery, resetTrigger, selectedCity }) => {
  const map = useMap();

  useEffect(() => {
    if (searchQuery && filteredReports.length > 0) {
      // If search query exists, zoom to search results
      const group = new L.FeatureGroup();
      filteredReports.forEach(report => {
        if (report.location?.lat && report.location?.lng) {
          group.addLayer(L.marker([report.location.lat, report.location.lng]));
        }
      });
      
      if (group.getLayers().length > 0) {
        map.fitBounds(group.getBounds().pad(0.2));
      }
    }
    else if (selectedCategory !== 'all' && filteredReports.length > 0) {
      // Auto-zoom when any specific category is selected
      const categoryReports = filteredReports.filter(r => r.category === selectedCategory);
      if (categoryReports.length > 0) {
        const group = new L.FeatureGroup();
        categoryReports.forEach(report => {
          if (report.location?.lat && report.location?.lng) {
            group.addLayer(L.marker([report.location.lat, report.location.lng]));
          }
        });
        
        if (group.getLayers().length > 0) {
          map.fitBounds(group.getBounds().pad(0.2));
        }
      }
    }
    else if (filteredReports.length > 0) {
      // Zoom to all filtered reports
      const group = new L.FeatureGroup();
      filteredReports.forEach(report => {
        if (report.location?.lat && report.location?.lng) {
          group.addLayer(L.marker([report.location.lat, report.location.lng]));
        }
      });
      
      if (group.getLayers().length > 0) {
        map.fitBounds(group.getBounds().pad(0.1));
      }
    }
  }, [filteredReports, selectedCategory, searchQuery, map]);

  // Reset view when resetTrigger changes
  useEffect(() => {
    const center = selectedCity === 'jaipur' ? [26.9124, 75.7873] : [28.6139, 77.2090];
    map.setView(center, 11);
  }, [resetTrigger, map, selectedCity]);

  return null;
};

const AreaMap = () => {
  const { reports } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [map, setMap] = useState(null);
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedCity, setSelectedCity] = useState('jaipur');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const mapContainerRef = useRef(null);
  const mainContainerRef = useRef(null);

  // Jaipur locations with coordinates
  const jaipurLocations = [
    {
      address: "MI Road, Near Sindhi Camp",
      area: "Central Jaipur",
      road: "MI Road",
      lat: 26.9196, lng: 75.7878
    },
    {
      address: "Jawahar Circle, Malviya Nagar",
      area: "South Jaipur", 
      road: "Jawahar Circle Road",
      lat: 26.8505, lng: 75.8004
    },
    {
      address: "Amrapali Circle, Vaishali Nagar",
      area: "North Jaipur",
      road: "Amrapali Road", 
      lat: 26.9278, lng: 75.7896
    },
    {
      address: "Bani Park Main Road",
      area: "West Jaipur",
      road: "Bani Park Road",
      lat: 26.9012, lng: 75.7963
    },
    {
      address: "Tonk Road, near Gaurav Tower",
      area: "South East Jaipur",
      road: "Tonk Road",
      lat: 26.8409, lng: 75.8087
    },
    {
      address: "Johari Bazaar, Old City",
      area: "Pink City",
      road: "Johari Bazaar",
      lat: 26.9239, lng: 75.8267
    },
    {
      address: "C Scheme, Ashok Marg",
      area: "Central Jaipur",
      road: "Ashok Marg",
      lat: 26.8996, lng: 75.7964
    },
    {
      address: "JLN Marg, near Ajmeri Gate", 
      road: "JLN Marg",
      area: "Central Jaipur",
      lat: 26.9215, lng: 75.8221
    },
    {
      address: "Raja Park Main Market",
      area: "East Jaipur",
      road: "Raja Park Road",
      lat: 26.8864, lng: 75.8021
    },
    {
      address: "Mansarovar Sector 7",
      area: "West Jaipur",
      road: "Mansarovar Road",
      lat: 26.8638, lng: 75.7534
    }
  ];

  // Delhi locations with coordinates
  const delhiLocations = [
    {
      address: "MG Road, Connaught Place",
      area: "Central Delhi",
      road: "MG Road",
      lat: 28.6328, lng: 77.2197
    },
    {
      address: "Ring Road, near Dhaula Kuan",
      area: "South West Delhi", 
      road: "Ring Road",
      lat: 28.5922, lng: 77.1697
    },
    {
      address: "GT Karnal Road, near Azadpur",
      area: "North Delhi",
      road: "GT Karnal Road", 
      lat: 28.7096, lng: 77.1814
    },
    {
      address: "Mathura Road, near Pragati Maidan",
      area: "Central Delhi",
      road: "Mathura Road",
      lat: 28.6170, lng: 77.2330
    },
    {
      address: "Aurobindo Marg, near IIT Delhi",
      area: "South Delhi",
      road: "Aurobindo Marg",
      lat: 28.5451, lng: 77.1923
    }
  ];

  // All available search terms for both cities
  const searchTerms = {
    jaipur: [
      "MI Road", "Jawahar Circle", "Amrapali Circle", "Bani Park", "Tonk Road",
      "Johari Bazaar", "C Scheme", "JLN Marg", "Raja Park", "Mansarovar",
      "Sodala", "Pratap Nagar", "Malviya Nagar", "Sanganer", "Bais Godam",
      "Central Jaipur", "South Jaipur", "North Jaipur", "West Jaipur", "East Jaipur",
      "Pink City", "Sindhi Camp", "Gaurav Tower", "Ajmeri Gate"
    ],
    delhi: [
      "Connaught Place", "MG Road", "Ring Road", "GT Karnal Road", "Mathura Road",
      "Aurobindo Marg", "Chandni Chowk", "Lajpat Nagar", "India Gate", "Paharganj",
      "Saket", "Central Delhi", "South Delhi", "North Delhi", "Old Delhi",
      "Dhaula Kuan", "Azadpur", "Pragati Maidan", "IIT Delhi"
    ]
  };

  // Get current city locations
  const getCurrentLocations = () => {
    return selectedCity === 'jaipur' ? jaipurLocations : delhiLocations;
  };

  // Get current search terms
  const getCurrentSearchTerms = () => {
    return searchTerms[selectedCity] || searchTerms.jaipur;
  };

  // Generate search suggestions
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchSuggestions([]);
      setShowSuggestions(false);
    } else {
      const filteredSuggestions = getCurrentSearchTerms().filter(term =>
        term.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchSuggestions(filteredSuggestions);
      setShowSuggestions(true);
    }
  }, [searchQuery, selectedCity]);

  // Enhance reports with real locations based on selected city
  const enhancedReports = reports.map((report, index) => {
    const currentLocations = getCurrentLocations();
    const location = currentLocations[index % currentLocations.length];
    
    return {
      ...report,
      location: {
        ...report.location,
        ...location,
        address: location.address,
        area: location.area,
        road: location.road,
        lat: location.lat,
        lng: location.lng
      }
    };
  });

  const filteredReports = enhancedReports.filter(report => {
    const categoryMatch = selectedCategory === 'all' || report.category === selectedCategory;
    const priorityMatch = selectedPriority === 'all' || 
      (selectedPriority === 'high' && report.priority >= 8) ||
      (selectedPriority === 'medium' && report.priority >= 4 && report.priority < 8) ||
      (selectedPriority === 'low' && report.priority < 4);
    
    const searchMatch = searchQuery === '' || 
      report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.location.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.location.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.location.road.toLowerCase().includes(searchQuery.toLowerCase());

    return categoryMatch && priorityMatch && searchMatch;
  });

  const getMarkerColor = (priority, status) => {
    if (status === 'resolved') return 'green';
    if (status === 'in-progress') return 'orange';
    if (status === 'seen') return 'blue';
    
    if (priority >= 8) return 'red';
    if (priority >= 6) return 'orange';
    if (priority >= 4) return 'yellow';
    return 'green';
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSearchQuery('');
  };

  const handleSearchSelect = (term) => {
    setSearchQuery(term);
    setShowSuggestions(false);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setShowSuggestions(false);
  };

  const focusOnCategory = (category) => {
    setSelectedCategory(category);
    setSearchQuery('');
  };

  // Fixed reset view function
  const resetView = () => {
    setSelectedCategory('all');
    setSelectedPriority('all');
    setSearchQuery('');
    setShowSuggestions(false);
    // Trigger map reset by updating resetTrigger
    setResetTrigger(prev => prev + 1);
  };

  // Fixed fullscreen function
  const toggleFullscreen = () => {
    if (!mainContainerRef.current) return;

    if (!isFullscreen) {
      // Enter fullscreen
      if (mainContainerRef.current.requestFullscreen) {
        mainContainerRef.current.requestFullscreen();
      } else if (mainContainerRef.current.webkitRequestFullscreen) {
        mainContainerRef.current.webkitRequestFullscreen();
      } else if (mainContainerRef.current.msRequestFullscreen) {
        mainContainerRef.current.msRequestFullscreen();
      }
    } else {
      // Exit fullscreen
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      }
    }
  };

  // Handle fullscreen change events
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isCurrentlyFullscreen = !!document.fullscreenElement;
      setIsFullscreen(isCurrentlyFullscreen);
      
      // Force map to update its size when entering/exiting fullscreen
      if (map) {
        setTimeout(() => {
          map.invalidateSize();
        }, 100);
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('msfullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('msfullscreenchange', handleFullscreenChange);
    };
  }, [map]);

  // Update map size when fullscreen state changes
  useEffect(() => {
    if (map) {
      setTimeout(() => {
        map.invalidateSize();
      }, 100);
    }
  }, [isFullscreen, map]);

  const handleCityChange = (city) => {
    setSelectedCity(city);
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedPriority('all');
    // Reset map view when city changes
    setResetTrigger(prev => prev + 1);
  };

  return (
    <div 
      ref={mainContainerRef}
      className={`space-y-6 ${isFullscreen ? 'fixed inset-0 z-50 bg-white p-6 overflow-auto' : ''}`}
    >
      {isFullscreen && (
        <div className="fixed top-4 right-4 z-50">
          <button 
            onClick={toggleFullscreen}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all shadow-lg"
          >
            <Minimize2 className="h-4 w-4" />
            Exit Fullscreen
          </button>
        </div>
      )}
      
      <div className={`flex items-center justify-between ${isFullscreen ? 'mt-12' : ''}`}>
        <h2 className="text-2xl font-bold text-gray-900">
          {isFullscreen ? 'Fullscreen Map View' : 'Area Map'}
        </h2>
        {!isFullscreen && (
          <div className="flex items-center gap-4">
            {/* City Selector */}
            <div className="flex items-center gap-2 bg-white/60 backdrop-blur-lg rounded-lg p-1 border border-gray-200">
              <button
                onClick={() => handleCityChange('jaipur')}
                className={`px-4 py-2 rounded-md transition-all ${
                  selectedCity === 'jaipur' 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Jaipur
              </button>
              <button
                onClick={() => handleCityChange('delhi')}
                className={`px-4 py-2 rounded-md transition-all ${
                  selectedCity === 'delhi' 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Delhi
              </button>
            </div>

            <button 
              onClick={resetView}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
            >
              <Navigation className="h-4 w-4" />
              Reset View
            </button>
            <button 
              onClick={toggleFullscreen}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-all"
            >
              <Maximize2 className="h-4 w-4" />
              Fullscreen
            </button>
          </div>
        )}
      </div>

      <div className={`grid gap-6 ${isFullscreen ? 'h-full' : 'lg:grid-cols-4'}`}>
        {/* Filters Sidebar - Hide in fullscreen */}
        {!isFullscreen && (
          <div className="space-y-6">
            {/* City Info */}
            <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {selectedCity === 'jaipur' ? 'Jaipur' : 'Delhi'} Map
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {selectedCity === 'jaipur' 
                  ? 'Pink City - Monitoring civic issues across Jaipur' 
                  : 'National Capital - Monitoring civic issues across Delhi'}
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <MapPin className="h-4 w-4 text-blue-600" />
                <span>
                  {selectedCity === 'jaipur' 
                    ? '26.9124° N, 75.7873° E' 
                    : '28.6139° N, 77.2090° E'}
                </span>
              </div>
            </div>

            {/* Search */}
            <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Search className="h-5 w-5 text-blue-600" />
                Search {selectedCity === 'jaipur' ? 'Jaipur' : 'Delhi'}
              </h3>
              <div className="space-y-2">
                <div className="relative">
                  <input
                    type="text"
                    placeholder={`Search ${selectedCity === 'jaipur' ? 'Jaipur' : 'Delhi'} area, road, or location...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => searchQuery && setShowSuggestions(true)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-10"
                  />
                  {searchQuery && (
                    <button
                      onClick={clearSearch}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
                
                {/* Search Suggestions */}
                {showSuggestions && searchSuggestions.length > 0 && (
                  <div className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {searchSuggestions.map((suggestion, index) => (
                      <div
                        key={index}
                        onClick={() => handleSearchSelect(suggestion)}
                        className="px-4 py-2 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                      >
                        <div className="flex items-center gap-2">
                          <Search className="h-3 w-3 text-gray-400" />
                          <span className="text-sm text-gray-700">{suggestion}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="text-xs text-gray-500">
                  Try: {selectedCity === 'jaipur' 
                    ? '"MI Road", "Malviya Nagar", "Pink City"' 
                    : '"Connaught Place", "MG Road", "South Delhi"'}
                </div>
              </div>
            </div>

            {/* Category Filter */}
            <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Filter className="h-5 w-5 text-blue-600" />
                Filters
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Categories</option>
                    <option value="pothole">Potholes</option>
                    <option value="garbage">Garbage</option>
                    <option value="streetlight">Street Lights</option>
                    <option value="water">Water Issues</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                  <select
                    value={selectedPriority}
                    onChange={(e) => setSelectedPriority(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Priorities</option>
                    <option value="high">High Priority (8-10)</option>
                    <option value="medium">Medium Priority (4-7)</option>
                    <option value="low">Low Priority (1-3)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => focusOnCategory('pothole')}
                  className="w-full flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                    <span className="text-sm font-medium text-red-800">Focus on Potholes</span>
                  </div>
                  <span className="text-red-600 font-bold">
                    {enhancedReports.filter(r => r.category === 'pothole').length}
                  </span>
                </button>

                <button 
                  onClick={() => focusOnCategory('garbage')}
                  className="w-full flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-orange-600" />
                    <span className="text-sm font-medium text-orange-800">Focus on Garbage</span>
                  </div>
                  <span className="text-orange-600 font-bold">
                    {enhancedReports.filter(r => r.category === 'garbage').length}
                  </span>
                </button>
                
                <button 
                  onClick={resetView}
                  className="w-full flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Navigation className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-800">Show All Issues</span>
                  </div>
                  <span className="text-blue-600 font-bold">{enhancedReports.length}</span>
                </button>
              </div>
            </div>

            {/* Legend */}
            <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Layers className="h-5 w-5 text-purple-600" />
                Legend
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">High Priority / Pending</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Medium Priority / In Progress</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Seen by Admin</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Resolved</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Map Statistics</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Total Issues:</span>
                  <span className="font-semibold text-gray-900">{filteredReports.length}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">High Priority:</span>
                  <span className="font-semibold text-red-600">
                    {filteredReports.filter(r => r.priority >= 8).length}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">In Progress:</span>
                  <span className="font-semibold text-orange-600">
                    {filteredReports.filter(r => r.status === 'in-progress').length}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Resolved:</span>
                  <span className="font-semibold text-green-600">
                    {filteredReports.filter(r => r.status === 'resolved').length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Map Area */}
        <div className={`${isFullscreen ? 'h-[calc(100vh-200px)]' : 'lg:col-span-3'}`} ref={mapContainerRef}>
          <div className="bg-white/60 backdrop-blur-lg rounded-xl border border-gray-200 overflow-hidden h-full">
            {/* Real Map Container */}
            <div className={`${isFullscreen ? 'h-full' : 'h-96'}`}>
              <MapContainer
                center={selectedCity === 'jaipur' ? [26.9124, 75.7873] : [28.6139, 77.2090]}
                zoom={11}
                style={{ height: '100%', width: '100%' }}
                whenCreated={setMap}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                
                <MapController 
                  filteredReports={filteredReports} 
                  selectedCategory={selectedCategory}
                  searchQuery={searchQuery}
                  resetTrigger={resetTrigger}
                  selectedCity={selectedCity}
                />
                
                {filteredReports.map((report) => (
                  <Marker
                    key={report.id}
                    position={[report.location.lat, report.location.lng]}
                    icon={createCustomIcon(getMarkerColor(report.priority, report.status))}
                  >
                    <Popup>
                      <div className="p-2 min-w-64">
                        <h4 className="font-bold text-gray-900 mb-2 text-lg">{report.title}</h4>
                        <p className="text-sm text-gray-600 mb-3">{report.description}</p>
                        
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg">
                            <MapPin className="h-4 w-4 text-blue-500" />
                            <div>
                              <div className="font-medium text-blue-800">{report.location.road}</div>
                              <div className="text-blue-600">{report.location.area}</div>
                              <div className="text-blue-500 text-xs">{report.location.address}</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2">
                              <span className="font-medium text-gray-600">Priority:</span> 
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                report.priority >= 8 ? 'bg-red-100 text-red-800' :
                                report.priority >= 6 ? 'bg-orange-100 text-orange-800' :
                                report.priority >= 4 ? 'bg-yellow-100 text-yellow-800' :
                                'bg-green-100 text-green-800'
                              }`}>
                                {report.priority}/10
                              </span>
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                              report.status === 'resolved' ? 'bg-green-100 text-green-800' :
                              report.status === 'in-progress' ? 'bg-orange-100 text-orange-800' :
                              report.status === 'seen' ? 'bg-blue-100 text-blue-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {report.status}
                            </span>
                          </div>
                          
                          <div className="flex items-center justify-between text-gray-500">
                            <span className="capitalize font-medium">
                              {report.category}
                            </span>
                            <span>{new Date(report.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>

            {/* Map Footer - Hide in fullscreen */}
            {!isFullscreen && (
              <div className="p-4 bg-gray-50 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center gap-4">
                    <span>Showing {filteredReports.length} issues on map</span>
                    {selectedCategory !== 'all' && (
                      <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                        selectedCategory === 'pothole' ? 'bg-red-100 text-red-700' :
                        selectedCategory === 'garbage' ? 'bg-orange-100 text-orange-700' :
                        selectedCategory === 'streetlight' ? 'bg-blue-100 text-blue-700' :
                        selectedCategory === 'water' ? 'bg-green-100 text-green-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                        <Navigation className="h-3 w-3" />
                        Auto-zoomed to {selectedCategory} locations
                      </span>
                    )}
                    {searchQuery && (
                      <span className="flex items-center gap-1 bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                        <Search className="h-3 w-3" />
                        Showing results for "{searchQuery}"
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    <span>Last updated: {new Date().toLocaleTimeString()}</span>
                    <button className="text-blue-600 hover:text-blue-700 font-medium">
                      Refresh Data
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions - Hide in fullscreen */}
          {!isFullscreen && (
            <div className="mt-6 grid md:grid-cols-4 gap-4">
              <div 
                onClick={() => focusOnCategory('pothole')}
                className="bg-white/60 backdrop-blur-lg rounded-xl p-4 border border-gray-200 text-center hover:shadow-lg transition-shadow cursor-pointer hover:border-red-300"
              >
                <div className="bg-red-100 p-3 rounded-full w-fit mx-auto mb-3">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Potholes</h3>
                <p className="text-2xl font-bold text-red-600">
                  {enhancedReports.filter(r => r.category === 'pothole').length}
                </p>
                <p className="text-sm text-gray-600">Click to auto-zoom</p>
              </div>

              <div 
                onClick={() => focusOnCategory('garbage')}
                className="bg-white/60 backdrop-blur-lg rounded-xl p-4 border border-gray-200 text-center hover:shadow-lg transition-shadow cursor-pointer hover:border-orange-300"
              >
                <div className="bg-orange-100 p-3 rounded-full w-fit mx-auto mb-3">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Garbage</h3>
                <p className="text-2xl font-bold text-orange-600">
                  {enhancedReports.filter(r => r.category === 'garbage').length}
                </p>
                <p className="text-sm text-gray-600">Click to auto-zoom</p>
              </div>

              <div 
                onClick={() => focusOnCategory('streetlight')}
                className="bg-white/60 backdrop-blur-lg rounded-xl p-4 border border-gray-200 text-center hover:shadow-lg transition-shadow cursor-pointer hover:border-blue-300"
              >
                <div className="bg-blue-100 p-3 rounded-full w-fit mx-auto mb-3">
                  <Eye className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Street Lights</h3>
                <p className="text-2xl font-bold text-blue-600">
                  {enhancedReports.filter(r => r.category === 'streetlight').length}
                </p>
                <p className="text-sm text-gray-600">Click to auto-zoom</p>
              </div>

              <div 
                onClick={() => focusOnCategory('water')}
                className="bg-white/60 backdrop-blur-lg rounded-xl p-4 border border-gray-200 text-center hover:shadow-lg transition-shadow cursor-pointer hover:border-green-300"
              >
                <div className="bg-green-100 p-3 rounded-full w-fit mx-auto mb-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Water Issues</h3>
                <p className="text-2xl font-bold text-green-600">
                  {enhancedReports.filter(r => r.category === 'water').length}
                </p>
                <p className="text-sm text-gray-600">Click to auto-zoom</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AreaMap;