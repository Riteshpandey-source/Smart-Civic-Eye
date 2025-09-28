// Type definitions for Smart Civic Eye

export const UserRoles = {
  CITIZEN: 'citizen',
  LOCAL_ADMIN: 'local_admin',
  STAFF_ADMIN: 'staff_admin',
  SUPER_ADMIN: 'super_admin'
};

export const ReportStatus = {
  PENDING: 'pending',
  SEEN: 'seen',
  IN_PROGRESS: 'in-progress',
  RESOLVED: 'resolved',
  SPAM: 'spam'
};

export const ReportCategories = {
  POTHOLE: 'pothole',
  GARBAGE: 'garbage',
  STREETLIGHT: 'streetlight',
  WATER: 'water',
  ROAD: 'road',
  TRAFFIC: 'traffic',
  OTHER: 'other'
};

export const PriorityLevels = {
  LOW: 1,
  MEDIUM: 5,
  HIGH: 8,
  CRITICAL: 10
};

export const BadgeTypes = {
  NEW_REPORTER: 'New Reporter',
  BRONZE_REPORTER: 'Bronze Reporter',
  SILVER_REPORTER: 'Silver Reporter',
  GOLD_CIVIC_HERO: 'Gold Civic Hero',
  COMMUNITY_HELPER: 'Community Helper',
  QUICK_REPORTER: 'Quick Reporter',
  PHOTO_EXPERT: 'Photo Expert',
  CONSISTENT_REPORTER: 'Consistent Reporter'
};

export const LevelTypes = {
  NEW_REPORTER: 'New Reporter',
  BRONZE_REPORTER: 'Bronze Reporter',
  SILVER_REPORTER: 'Silver Reporter',
  GOLD_CIVIC_HERO: 'Gold Civic Hero',
  PLATINUM_CHAMPION: 'Platinum Champion'
};

// User interface
export const createUser = (userData) => ({
  id: userData.id || '',
  name: userData.name || '',
  email: userData.email || '',
  phone: userData.phone || '',
  role: userData.role || UserRoles.CITIZEN,
  points: userData.points || 0,
  badges: userData.badges || [],
  level: userData.level || LevelTypes.NEW_REPORTER,
  rank: userData.rank || 0,
  totalReports: userData.totalReports || 0,
  resolvedReports: userData.resolvedReports || 0,
  createdAt: userData.createdAt || new Date().toISOString(),
  lastActive: userData.lastActive || new Date().toISOString(),
  status: userData.status || 'active'
});

// Admin interface
export const createAdmin = (adminData) => ({
  id: adminData.id || '',
  name: adminData.name || '',
  email: adminData.email || '',
  role: adminData.role || UserRoles.LOCAL_ADMIN,
  area: adminData.area || '',
  department: adminData.department || '',
  state: adminData.state || '', // Admin's assigned state
  city: adminData.city || '', // Admin's assigned city
  permissions: adminData.permissions || [],
  createdAt: adminData.createdAt || new Date().toISOString(),
  lastActive: adminData.lastActive || new Date().toISOString(),
  status: adminData.status || 'active'
});

// Report interface
export const createReport = (reportData) => ({
  id: reportData.id || '',
  title: reportData.title || '',
  description: reportData.description || '',
  category: reportData.category || ReportCategories.OTHER,
  status: reportData.status || ReportStatus.PENDING,
  priority: reportData.priority || PriorityLevels.MEDIUM,
  location: {
    lat: reportData.location?.lat || 0,
    lng: reportData.location?.lng || 0,
    address: reportData.location?.address || '',
    area: reportData.location?.area || '',
    road: reportData.location?.road || ''
  },
  userId: reportData.userId || '',
  assignedTo: reportData.assignedTo || null,
  createdAt: reportData.createdAt || new Date().toISOString(),
  updatedAt: reportData.updatedAt || new Date().toISOString(),
  estimatedCost: reportData.estimatedCost || null,
  actualCost: reportData.actualCost || null,
  notes: reportData.notes || '',
  feedback: reportData.feedback || null,
  photo: reportData.photo || null,
  voiceNote: reportData.voiceNote || null,
  aiAnalysis: reportData.aiAnalysis || null,
  spamScore: reportData.spamScore || 0,
  aiConfidence: reportData.aiConfidence || 0
});

// Chat Message interface
export const createChatMessage = (messageData) => ({
  id: messageData.id || '',
  reportId: messageData.reportId || '',
  senderId: messageData.senderId || '',
  senderName: messageData.senderName || '',
  senderRole: messageData.senderRole || UserRoles.CITIZEN,
  message: messageData.message || '',
  timestamp: messageData.timestamp || new Date().toISOString(),
  isRead: messageData.isRead || false,
  attachments: messageData.attachments || []
});

// Leaderboard User interface
export const createLeaderboardUser = (userData) => ({
  id: userData.id || '',
  name: userData.name || '',
  points: userData.points || 0,
  badges: userData.badges || [],
  level: userData.level || LevelTypes.NEW_REPORTER,
  rank: userData.rank || 0,
  totalReports: userData.totalReports || 0,
  resolvedReports: userData.resolvedReports || 0,
  monthlyPoints: userData.monthlyPoints || 0,
  streak: userData.streak || 0
});

// Budget interface
export const createBudget = (budgetData) => ({
  id: budgetData.id || '',
  area: budgetData.area || '',
  department: budgetData.department || '',
  totalAllocated: budgetData.totalAllocated || 0,
  totalSpent: budgetData.totalSpent || 0,
  remaining: budgetData.remaining || 0,
  fiscalYear: budgetData.fiscalYear || new Date().getFullYear(),
  createdAt: budgetData.createdAt || new Date().toISOString(),
  updatedAt: budgetData.updatedAt || new Date().toISOString()
});

// Feedback interface
export const createFeedback = (feedbackData) => ({
  id: feedbackData.id || '',
  reportId: feedbackData.reportId || '',
  userId: feedbackData.userId || '',
  rating: feedbackData.rating || 0,
  comment: feedbackData.comment || '',
  createdAt: feedbackData.createdAt || new Date().toISOString()
});

// AI Analysis interface
export const createAIAnalysis = (analysisData) => ({
  category: analysisData.category || ReportCategories.OTHER,
  confidence: analysisData.confidence || 0,
  spamScore: analysisData.spamScore || 0,
  severity: analysisData.severity || PriorityLevels.MEDIUM,
  insights: analysisData.insights || '',
  suggestedPriority: analysisData.suggestedPriority || PriorityLevels.MEDIUM,
  isSpam: analysisData.isSpam || false
});

// Helper functions
export const calculateUserLevel = (points) => {
  if (points >= 500) return LevelTypes.PLATINUM_CHAMPION;
  if (points >= 300) return LevelTypes.GOLD_CIVIC_HERO;
  if (points >= 150) return LevelTypes.SILVER_REPORTER;
  if (points >= 50) return LevelTypes.BRONZE_REPORTER;
  return LevelTypes.NEW_REPORTER;
};

export const calculateBadges = (userStats) => {
  const badges = [];
  const { totalReports, resolvedReports, points, streak } = userStats;
  
  if (totalReports >= 1) badges.push(BadgeTypes.NEW_REPORTER);
  if (totalReports >= 10) badges.push(BadgeTypes.BRONZE_REPORTER);
  if (totalReports >= 25) badges.push(BadgeTypes.SILVER_REPORTER);
  if (totalReports >= 50) badges.push(BadgeTypes.GOLD_CIVIC_HERO);
  if (resolvedReports >= 20) badges.push(BadgeTypes.COMMUNITY_HELPER);
  if (streak >= 7) badges.push(BadgeTypes.CONSISTENT_REPORTER);
  if (points >= 100) badges.push(BadgeTypes.QUICK_REPORTER);
  
  return badges;
};

export const getPriorityColor = (priority) => {
  if (priority >= 8) return 'red';
  if (priority >= 6) return 'orange';
  if (priority >= 4) return 'yellow';
  return 'green';
};

export const getStatusColor = (status) => {
  switch (status) {
    case ReportStatus.RESOLVED: return 'green';
    case ReportStatus.IN_PROGRESS: return 'orange';
    case ReportStatus.SEEN: return 'blue';
    case ReportStatus.SPAM: return 'gray';
    default: return 'red';
  }
};

export const getCategoryIcon = (category) => {
  switch (category) {
    case ReportCategories.POTHOLE: return 'AlertTriangle';
    case ReportCategories.GARBAGE: return 'Clock';
    case ReportCategories.STREETLIGHT: return 'Eye';
    case ReportCategories.WATER: return 'CheckCircle';
    case ReportCategories.ROAD: return 'MapPin';
    case ReportCategories.TRAFFIC: return 'Navigation';
    default: return 'MapPin';
  }
};

export const getCategoryColor = (category) => {
  switch (category) {
    case ReportCategories.POTHOLE: return 'red';
    case ReportCategories.GARBAGE: return 'orange';
    case ReportCategories.STREETLIGHT: return 'blue';
    case ReportCategories.WATER: return 'green';
    case ReportCategories.ROAD: return 'purple';
    case ReportCategories.TRAFFIC: return 'yellow';
    default: return 'gray';
  }
};
