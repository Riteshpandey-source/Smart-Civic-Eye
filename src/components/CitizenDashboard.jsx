import React, { useState } from 'react';
import { 
  Camera, 
  MapPin, 
  Award, 
  TrendingUp, 
  MessageCircle, 
  Phone,
  Plus,
  Eye,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Trophy,
  Medal,
  Star,
  Users,
  Target
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import ReportForm from './ReportForm';
import ReportChat from './ReportChat';
import Leaderboard from './Leaderboard';

function CitizenDashboard() {
  const { user, logout } = useAuth();
  const { reports, setCurrentView, leaderboard } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedReport, setSelectedReport] = useState(null);

  if (!user || user.role !== 'citizen') return null;

  const userReports = reports.filter(report => report.userId === user.id);
  const pendingReports = userReports.filter(report => report.status === 'pending').length;
  const resolvedReports = userReports.filter(report => report.status === 'resolved').length;
  const inProgressReports = userReports.filter(report => report.status === 'in-progress').length;

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'seen': return 'text-blue-600 bg-blue-100';
      case 'in-progress': return 'text-orange-600 bg-orange-100';
      case 'resolved': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const helplineNumbers = [
    { name: 'Police', number: '100', icon: '🚔' },
    { name: 'Fire Brigade', number: '101', icon: '🚒' },
    { name: 'Ambulance', number: '102', icon: '🚑' },
    { name: 'Municipal Helpline', number: '1916', icon: '🏛️' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-green-600 p-2 rounded-xl">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Smart Civic Eye</h1>
                <p className="text-sm text-gray-600">Citizen Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="font-semibold text-gray-900">{user.name}</p>
                <p className="text-sm text-gray-600">{user.level} • {user.points} points</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-600 rounded-full flex items-center justify-center text-white font-semibold">
                {user.name.charAt(0)}
              </div>
              <button
                onClick={logout}
                className="text-gray-600 hover:text-red-600 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Navigation Tabs */}
        <div className="flex space-x-6 mb-8 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview', icon: TrendingUp },
            { id: 'report', label: 'Report Issue', icon: Plus },
            { id: 'my-reports', label: 'My Reports', icon: Eye },
            { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
            { id: 'chat', label: 'Messages', icon: MessageCircle },
            { id: 'helpline', label: 'Emergency', icon: Phone },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">

            {/* Welcome Message */}
            <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Welcome back, {user.name}! 👋</h2>
                  <p className="text-blue-100">
                    Thank you for making your community better. You're currently ranked #{user.rank} on the leaderboard!
                  </p>
                </div>
                <div className="text-right">
                  <div className="bg-white/20 rounded-lg p-3 mb-2">
                    <Trophy className="h-8 w-8 mx-auto mb-1" />
                    <p className="text-sm font-medium">Rank #{user.rank}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-5 gap-6">
              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Eye className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Reports</p>
                    <p className="text-2xl font-bold text-gray-900">{userReports.length}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500">All time reports</p>
              </div>

              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-yellow-100 p-2 rounded-lg">
                    <Clock className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Pending</p>
                    <p className="text-2xl font-bold text-gray-900">{pendingReports}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500">Awaiting review</p>
              </div>

              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-orange-100 p-2 rounded-lg">
                    <Target className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">In Progress</p>
                    <p className="text-2xl font-bold text-gray-900">{inProgressReports}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500">Being worked on</p>
              </div>

              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Resolved</p>
                    <p className="text-2xl font-bold text-gray-900">{resolvedReports}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500">Successfully fixed</p>
              </div>

              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <Award className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Points Earned</p>
                    <p className="text-2xl font-bold text-gray-900">{user.points}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500">Civic contribution</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Camera className="h-6 w-6 text-blue-600" />
                  Quick Report
                </h3>
                <p className="text-gray-600 mb-4">
                  Spotted an issue? Report it instantly and earn points for making your community better.
                </p>
                <button
                  onClick={() => setActiveTab('report')}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="h-5 w-5" />
                  Report New Issue
                </button>
              </div>

              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Trophy className="h-6 w-6 text-purple-600" />
                  Your Ranking
                </h3>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-2xl font-bold text-purple-600">#{user.rank}</p>
                    <p className="text-sm text-gray-600">Current Rank</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-gray-900">{user.level}</p>
                    <p className="text-sm text-gray-600">Current Level</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab('leaderboard')}
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-2 rounded-lg font-medium hover:from-purple-700 hover:to-purple-800 transition-all"
                >
                  View Leaderboard
                </button>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Award className="h-6 w-6 text-purple-600" />
                Your Achievements
              </h3>
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                {user.badges.map((badge, index) => (
                  <div key={index} className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-lg text-center">
                    <Medal className="h-8 w-8 mx-auto mb-2" />
                    <p className="font-medium">{badge}</p>
                  </div>
                ))}
                <div className="border-2 border-dashed border-gray-300 text-gray-500 p-4 rounded-lg text-center">
                  <Star className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                  <p className="font-medium">More to unlock...</p>
                </div>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-yellow-800 text-sm">
                  <strong>Next Badge:</strong> Report 5 more issues to unlock "Community Champion" badge! 🏆
                </p>
              </div>
            </div>

            {/* Recent Reports */}
            <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Recent Reports</h3>
                <button
                  onClick={() => setActiveTab('my-reports')}
                  className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
                >
                  View All <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-3">
                {userReports.slice(0, 3).map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div>
                      <h4 className="font-medium text-gray-900">{report.title}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {report.location.address}
                        </span>
                        <span>Priority: {report.priority}/10</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                        {report.status}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(report.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
                {userReports.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-500 mb-4">No reports yet</p>
                    <button
                      onClick={() => setActiveTab('report')}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all"
                    >
                      Create Your First Report
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Report Issue Tab */}
        {activeTab === 'report' && <ReportForm />}

        {/* My Reports Tab */}
        {activeTab === 'my-reports' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">My Reports</h2>
              <div className="flex items-center gap-4">
                <div className="text-right text-sm text-gray-600">
                  <p>Total: {userReports.length} | Resolved: {resolvedReports} | Success Rate: {userReports.length > 0 ? Math.round((resolvedReports / userReports.length) * 100) : 0}%</p>
                </div>
                <button
                  onClick={() => setActiveTab('report')}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all flex items-center gap-2"
                >
                  <Plus className="h-4 w-4" />
                  New Report
                </button>
              </div>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex space-x-2 overflow-x-auto">
              {[
                { id: 'all', label: 'All Reports', count: userReports.length },
                { id: 'pending', label: 'Pending', count: pendingReports },
                { id: 'in-progress', label: 'In Progress', count: inProgressReports },
                { id: 'resolved', label: 'Resolved', count: resolvedReports },
              ].map((filter) => (
                <button
                  key={filter.id}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap bg-gray-100 text-gray-700 hover:bg-gray-200"
                >
                  {filter.label}
                  <span className="bg-gray-300 text-gray-700 px-2 py-1 rounded-full text-xs">
                    {filter.count}
                  </span>
                </button>
              ))}
            </div>

            <div className="grid gap-6">
              {userReports.map((report) => (
                <div key={report.id} className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{report.title}</h3>
                      <p className="text-gray-600 mb-2">{report.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {report.location.address}
                        </span>
                        <span>Priority: {report.priority}/10</span>
                        <span className="capitalize">{report.category}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(report.status)}`}>
                        {report.status}
                      </span>
                      {report.status === 'resolved' && report.feedback && (
                        <div className="mt-2 flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < report.feedback.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>Created: {new Date(report.createdAt).toLocaleDateString()}</span>
                      {report.updatedAt !== report.createdAt && (
                        <span>Updated: {new Date(report.updatedAt).toLocaleDateString()}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {report.status === 'resolved' && !report.feedback && (
                        <button className="text-yellow-600 hover:text-yellow-700 font-medium text-sm flex items-center gap-1">
                          <Star className="h-4 w-4" />
                          Rate Service
                        </button>
                      )}
                      <button
                        onClick={() => setSelectedReport(report.id)}
                        className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
                      >
                        <MessageCircle className="h-4 w-4" />
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              
              {userReports.length === 0 && (
                <div className="text-center py-12">
                  <Eye className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No Reports Yet</h3>
                  <p className="text-gray-600 mb-6">Start making a difference by reporting civic issues in your area</p>
                  <button
                    onClick={() => setActiveTab('report')}
                    className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all"
                  >
                    Report Your First Issue
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Leaderboard Tab */}
        {activeTab === 'leaderboard' && <Leaderboard />}

        {/* Chat Tab */}
        {activeTab === 'chat' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Messages</h2>
            {selectedReport ? (
              <ReportChat 
                reportId={selectedReport} 
                onBack={() => setSelectedReport(null)}
              />
            ) : (
              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-8 border border-gray-200 text-center">
                <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Select a Report</h3>
                <p className="text-gray-600 mb-6">Choose a report from "My Reports" to start chatting with authorities</p>
                <button
                  onClick={() => setActiveTab('my-reports')}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Go to My Reports
                </button>
              </div>
            )}
          </div>
        )}

        {/* Emergency Helpline Tab */}
        {activeTab === 'helpline' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Emergency Helplines</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {helplineNumbers.map((helpline, index) => (
                <div key={index} className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-3xl">{helpline.icon}</div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{helpline.name}</h3>
                      <p className="text-2xl font-bold text-blue-600">{helpline.number}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => window.open(`tel:${helpline.number}`)}
                    className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-3 rounded-lg font-medium hover:from-red-600 hover:to-red-700 transition-all flex items-center justify-center gap-2"
                  >
                    <Phone className="h-4 w-4" />
                    Call Now
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <AlertCircle className="h-6 w-6 text-yellow-600" />
                <h3 className="text-lg font-semibold text-yellow-800">Emergency Guidelines</h3>
              </div>
              <ul className="text-yellow-700 space-y-2">
                <li>• Only call emergency numbers for actual emergencies</li>
                <li>• Provide clear location and nature of emergency</li>
                <li>• Stay calm and follow operator instructions</li>
                <li>• Use Smart Civic Eye for non-emergency civic issues</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CitizenDashboard;
