import React, { createContext, useContext, useState } from 'react';
import { createReport, createChatMessage, createLeaderboardUser, ReportStatus, ReportCategories, PriorityLevels } from '../types';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

const mockReports = [
  // Delhi Reports
  createReport({
    id: '1',
    title: 'Large Pothole on Main Road',
    description: 'Deep pothole causing traffic issues near Metro Station',
    category: ReportCategories.POTHOLE,
    status: ReportStatus.PENDING,
    priority: 9,
    location: {
      lat: 28.6328,
      lng: 77.2197,
      address: 'MG Road, Connaught Place',
      area: 'Central Delhi',
      road: 'MG Road',
      city: 'Delhi',
      state: 'Delhi'
    },
    userId: '1',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
  }),
  createReport({
    id: '2',
    title: 'Garbage Overflow',
    description: 'Community dustbin overflowing for past 3 days',
    category: ReportCategories.GARBAGE,
    status: ReportStatus.IN_PROGRESS,
    priority: 7,
    location: {
      lat: 28.5922,
      lng: 77.1697,
      address: 'Ring Road, near Dhaula Kuan',
      area: 'South West Delhi',
      road: 'Ring Road',
      city: 'Delhi',
      state: 'Delhi'
    },
    userId: '2',
    assignedTo: 'Sanitation Dept',
    createdAt: '2024-01-14T14:20:00Z',
    updatedAt: '2024-01-16T09:15:00Z',
  }),
  
  // Jaipur Reports
  createReport({
    id: '3',
    title: 'Broken Street Light',
    description: 'Street light not working since last week, creating safety issues',
    category: ReportCategories.STREETLIGHT,
    status: ReportStatus.RESOLVED,
    priority: 6,
    location: {
      lat: 26.9124,
      lng: 75.7873,
      address: 'MI Road, Pink City',
      area: 'Pink City',
      road: 'MI Road',
      city: 'Jaipur',
      state: 'Rajasthan'
    },
    userId: '1',
    assignedTo: 'Electrical Dept',
    createdAt: '2024-01-12T16:45:00Z',
    updatedAt: '2024-01-17T11:30:00Z',
    estimatedCost: 2500,
    actualCost: 2200,
    feedback: {
      rating: 5,
      comment: 'Fixed quickly, very satisfied!'
    }
  }),
  createReport({
    id: '4',
    title: 'Water Leakage',
    description: 'Major water pipe leakage causing road flooding',
    category: ReportCategories.WATER,
    status: ReportStatus.IN_PROGRESS,
    priority: 8,
    location: {
      lat: 26.9220,
      lng: 75.7785,
      address: 'C-Scheme, Civil Lines',
      area: 'C-Scheme',
      road: 'Civil Lines',
      city: 'Jaipur',
      state: 'Rajasthan'
    },
    userId: '3',
    assignedTo: 'Water Works Dept',
    createdAt: '2024-01-16T08:20:00Z',
    updatedAt: '2024-01-17T14:10:00Z',
    estimatedCost: 15000,
    notes: 'Requires excavation work, coordinating with traffic police'
  }),
  
  // Ranchi Reports
  createReport({
    id: '5',
    title: 'Road Damage on Main Road',
    description: 'Severe road damage affecting daily commuters',
    category: ReportCategories.POTHOLE,
    status: ReportStatus.PENDING,
    priority: 8,
    location: {
      lat: 23.3441,
      lng: 85.3096,
      address: 'Main Road, Ranchi',
      area: 'Main Road',
      road: 'Main Road',
      city: 'Ranchi',
      state: 'Jharkhand'
    },
    userId: '4',
    createdAt: '2024-01-18T09:15:00Z',
    updatedAt: '2024-01-18T09:15:00Z',
  }),
  createReport({
    id: '6',
    title: 'Garbage Collection Issue',
    description: 'Garbage not being collected regularly in residential area',
    category: ReportCategories.GARBAGE,
    status: ReportStatus.IN_PROGRESS,
    priority: 6,
    location: {
      lat: 23.3500,
      lng: 85.3200,
      address: 'Lalpur Chowk',
      area: 'Lalpur',
      road: 'Lalpur Chowk',
      city: 'Ranchi',
      state: 'Jharkhand'
    },
    userId: '5',
    assignedTo: 'Sanitation Dept',
    createdAt: '2024-01-17T11:30:00Z',
    updatedAt: '2024-01-18T10:45:00Z',
  }),
  
  // Jamshedpur Reports
  createReport({
    id: '7',
    title: 'Street Light Malfunction',
    description: 'Multiple street lights not working in industrial area',
    category: ReportCategories.STREETLIGHT,
    status: ReportStatus.PENDING,
    priority: 7,
    location: {
      lat: 22.8046,
      lng: 86.2029,
      address: 'Bistupur',
      area: 'Bistupur',
      road: 'Bistupur',
      city: 'Jamshedpur',
      state: 'Jharkhand'
    },
    userId: '6',
    createdAt: '2024-01-19T14:20:00Z',
    updatedAt: '2024-01-19T14:20:00Z',
  }),
  createReport({
    id: '8',
    title: 'Water Supply Problem',
    description: 'Intermittent water supply affecting residents',
    category: ReportCategories.WATER,
    status: ReportStatus.IN_PROGRESS,
    priority: 9,
    location: {
      lat: 22.8100,
      lng: 86.2000,
      address: 'Sakchi',
      area: 'Sakchi',
      road: 'Sakchi',
      city: 'Jamshedpur',
      state: 'Jharkhand'
    },
    userId: '7',
    assignedTo: 'Water Works Dept',
    createdAt: '2024-01-20T08:00:00Z',
    updatedAt: '2024-01-20T12:30:00Z',
    estimatedCost: 20000,
    notes: 'Major pipeline repair required'
  }),
];

const mockLeaderboard = [
  createLeaderboardUser({
    id: '1',
    name: 'Rahul Sharma',
    points: 150,
    badges: ['Bronze Reporter', 'Community Helper'],
    level: 'Silver Reporter',
    rank: 1,
    totalReports: 15,
    resolvedReports: 12,
  }),
  createLeaderboardUser({
    id: '2',
    name: 'Priya Singh',
    points: 120,
    badges: ['Bronze Reporter', 'Quick Reporter'],
    level: 'Silver Reporter',
    rank: 2,
    totalReports: 12,
    resolvedReports: 10,
  }),
  createLeaderboardUser({
    id: '3',
    name: 'Amit Kumar',
    points: 95,
    badges: ['Bronze Reporter'],
    level: 'Bronze Reporter',
    rank: 3,
    totalReports: 9,
    resolvedReports: 7,
  }),
  createLeaderboardUser({
    id: '4',
    name: 'Sneha Patel',
    points: 80,
    badges: ['New Reporter', 'Photo Expert'],
    level: 'Bronze Reporter',
    rank: 4,
    totalReports: 8,
    resolvedReports: 6,
  }),
  createLeaderboardUser({
    id: '5',
    name: 'Vikash Gupta',
    points: 65,
    badges: ['New Reporter'],
    level: 'Bronze Reporter',
    rank: 5,
    totalReports: 6,
    resolvedReports: 4,
  }),
];

export const AppProvider = ({ children }) => {
  const [reports, setReports] = useState(mockReports);
  const [chatMessages, setChatMessages] = useState([]);
  const [currentView, setCurrentView] = useState('home');
  const [leaderboard] = useState(mockLeaderboard);

  const addReport = (reportData) => {
    const newReport = createReport({
      ...reportData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    setReports(prev => [newReport, ...prev]);
  };

  const updateReportStatus = (reportId, status) => {
    setReports(prev => prev.map(report => 
      report.id === reportId 
        ? { ...report, status, updatedAt: new Date().toISOString() }
        : report
    ));
  };

  const addChatMessage = (messageData) => {
    const newMessage = createChatMessage({
      ...messageData,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
    });
    setChatMessages(prev => [...prev, newMessage]);
  };

  const updateReportCost = (reportId, estimatedCost, actualCost) => {
    setReports(prev => prev.map(report => 
      report.id === reportId 
        ? { ...report, estimatedCost, actualCost, updatedAt: new Date().toISOString() }
        : report
    ));
  };

  const addReportNote = (reportId, note) => {
    setReports(prev => prev.map(report => 
      report.id === reportId 
        ? { ...report, notes: note, updatedAt: new Date().toISOString() }
        : report
    ));
  };

  return (
    <AppContext.Provider value={{
      reports,
      addReport,
      updateReportStatus,
      chatMessages,
      addChatMessage,
      currentView,
      setCurrentView,
      leaderboard,
      updateReportCost,
      addReportNote,
    }}>
      {children}
    </AppContext.Provider>
  );
};
