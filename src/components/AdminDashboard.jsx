import React, { useState } from 'react';
import { 
  BarChart3, 
  Users, 
  MapPin, 
  MessageCircle, 
  DollarSign,
  Eye,
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Filter,
  Search,
  Settings,
  UserPlus,
  Edit3,
  Save,
  X,
  IndianRupee,
  PieChart,
  Calendar
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import AreaMap from './AreaMap';
import BudgetTracker from './BudgetTracker';
import UserManagement from './UserManagement';
const AdminDashboard= () => {
  const { user, logout } = useAuth();
  const { reports, updateReportStatus, updateReportCost, addReportNote } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
 const [editingReport, setEditingReport] = useState(null);
  const [editData, setEditData] = useState({ estimatedCost: '', actualCost: '', notes: '' });

  if (user?.role === 'citizen') return null;

  const filteredReports = reports.filter(report => {
    const matchesStatus = filterStatus === 'all' || report.status === filterStatus;
    const matchesSearch = report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.location.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const stats = {
    total: reports.length,
    pending: reports.filter(r => r.status === 'pending').length,
    inProgress: reports.filter(r => r.status === 'in-progress').length,
    resolved: reports.filter(r => r.status === 'resolved').length,
    highPriority: reports.filter(r => r.priority >= 8).length,
    totalBudget: reports.reduce((sum, r) => sum + (r.estimatedCost || 0), 0),
    spentBudget: reports.reduce((sum, r) => sum + (r.actualCost || 0), 0),
  };

const getStatusColor = status => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'seen': return 'text-blue-600 bg-blue-100 border-blue-200';
      case 'in-progress': return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'resolved': return 'text-green-600 bg-green-100 border-green-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getPriorityColor = priority => {
    if (priority >= 8) return 'text-red-600 bg-red-100';
    if (priority >= 6) return 'text-orange-600 bg-orange-100';
    if (priority >= 4) return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  const handleEditReport = reportId => {
    const report = reports.find(r => r.id === reportId);
    if (report) {
      setEditData({
        estimatedCost: report.estimatedCost?.toString() || '',
        actualCost: report.actualCost?.toString() || '',
        notes: report.notes || ''
      });
      setEditingReport(reportId);
    }
  };

  const handleSaveEdit = reportId => {
    const estimatedCost = parseFloat(editData.estimatedCost) || 0;
    const actualCost = parseFloat(editData.actualCost) || 0;
    
    updateReportCost(reportId, estimatedCost, actualCost);
    if (editData.notes) {
      addReportNote(reportId, editData.notes);
    }
    
    setEditingReport(null);
    setEditData({ estimatedCost: '', actualCost: '', notes: '' });
  };

  const handleCancelEdit = () => {
    setEditingReport(null);
    setEditData({ estimatedCost: '', actualCost: '', notes: '' });
  };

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
                <p className="text-sm text-gray-600">Admin Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="font-semibold text-gray-900">{user?.name}</p>
                <p className="text-sm text-gray-600 capitalize">{user?.role?.replace('_', ' ')}</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-600 rounded-full flex items-center justify-center text-white font-semibold">
                {user?.name.charAt(0)}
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
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'reports', label: 'Manage Reports', icon: Eye },
            { id: 'map', label: 'Area Map', icon: MapPin },
            { id: 'budget', label: 'Budget Tracker', icon: IndianRupee },
            { id: 'communication', label: 'Communication', icon: MessageCircle },
            { id: 'users', label: 'User Management', icon: Users },
            { id: 'analytics', label: 'Analytics', icon: PieChart },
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
            {/* Stats Cards */}
            <div className="grid md:grid-cols-6 gap-6">
              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Eye className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Reports</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-green-600 text-sm">
                  <TrendingUp className="h-4 w-4" />
                  <span>+12% from last month</span>
                </div>
              </div>

              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-yellow-100 p-2 rounded-lg">
                    <Clock className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Pending</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">Needs immediate attention</p>
              </div>

              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-orange-100 p-2 rounded-lg">
                    <AlertTriangle className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">In Progress</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.inProgress}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">Being worked on</p>
              </div>

              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Resolved</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.resolved}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">Successfully completed</p>
              </div>

              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-red-100 p-2 rounded-lg">
                    <AlertTriangle className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">High Priority</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.highPriority}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">Urgent attention needed</p>
              </div>

              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <IndianRupee className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Budget Used</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.totalBudget > 0 ? Math.round((stats.spentBudget / stats.totalBudget) * 100) : 0}%
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">₹{stats.spentBudget.toLocaleString()} spent</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-yellow-600" />
                  Urgent Actions Required
                </h3>
                <div className="space-y-3">
                  {reports.filter(r => r.priority >= 8 && r.status === 'pending').slice(0, 3).map(report => (
                    <div key={report.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{report.title}</p>
                        <p className="text-xs text-gray-600">{report.location.address}</p>
                      </div>
                      <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs font-medium">
                        P{report.priority}
                      </span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setActiveTab('reports')}
                  className="w-full mt-4 bg-red-600 text-white py-2 rounded-lg font-medium hover:bg-red-700 transition-all"
                >
                  View All Urgent
                </button>
              </div>

              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  Today's Activity
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">New Reports</span>
                    <span className="font-semibold text-blue-600">
                      {reports.filter(r => new Date(r.createdAt).toDateString() === new Date().toDateString()).length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Resolved Today</span>
                    <span className="font-semibold text-green-600">
                      {reports.filter(r => r.status === 'resolved' && new Date(r.updatedAt).toDateString() === new Date().toDateString()).length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Response Rate</span>
                    <span className="font-semibold text-purple-600">94%</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  Performance Metrics
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Avg Response Time</span>
                    <span className="font-semibold text-blue-600">2.3h</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Resolution Rate</span>
                    <span className="font-semibold text-green-600">87%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Citizen Satisfaction</span>
                    <span className="font-semibold text-purple-600">4.2/5</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Category Distribution</h3>
                <div className="space-y-4">
                  {['pothole', 'garbage', 'streetlight', 'water', 'other'].map(category => {
                    const count = reports.filter(r => r.category === category).length;
                    const percentage = reports.length > 0 ? (count / reports.length) * 100 : 0;
                    return (
                      <div key={category} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-700 capitalize">{category}</span>
                          <span className="font-semibold text-gray-900">{count}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h3>
                <div className="space-y-3">
                  {reports.slice(0, 5).map(report => (
                    <div key={report.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className={`w-3 h-3 rounded-full ${
                        report.status === 'resolved' ? 'bg-green-500' :
                        report.status === 'in-progress' ? 'bg-orange-500' :
                        report.status === 'seen' ? 'bg-blue-500' : 'bg-yellow-500'
                      }`}></div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 text-sm">{report.title}</p>
                        <p className="text-xs text-gray-600">
                          {new Date(report.updatedAt).toLocaleDateString()} • {report.status}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Manage Reports Tab */}
        {activeTab === 'reports' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Manage Reports</h2>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="h-5 w-5 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search reports..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="h-5 w-5 text-gray-600" />
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="seen">Seen</option>
                    <option value="in-progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div key={report.id} className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">{report.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(report.priority)}`}>
                          Priority {report.priority}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(report.status)}`}>
                          {report.status}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-3">{report.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {report.location.address}
                        </span>
                        <span>Category: {report.category}</span>
                        <span>Created: {new Date(report.createdAt).toLocaleDateString()}</span>
                        {report.estimatedCost && (
                          <span>Budget: ₹{report.estimatedCost.toLocaleString()}</span>
                        )}
                      </div>
                      {report.notes && (
                        <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                          <p className="text-sm text-blue-800"><strong>Notes:</strong> {report.notes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Edit Form */}
                  {editingReport === report.id && (
                    <div className="mb-4 p-4 bg-gray-50 rounded-lg border">
                      <h4 className="font-medium text-gray-900 mb-3">Edit Report Details</h4>
                      <div className="grid md:grid-cols-3 gap-4 mb-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Estimated Cost (₹)
                          </label>
                          <input
                            type="number"
                            value={editData.estimatedCost}
                            onChange={(e) => setEditData(prev => ({ ...prev, estimatedCost: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="0"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Actual Cost (₹)
                          </label>
                          <input
                            type="number"
                            value={editData.actualCost}
                            onChange={(e) => setEditData(prev => ({ ...prev, actualCost: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="0"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Internal Notes
                          </label>
                          <input
                            type="text"
                            value={editData.notes}
                            onChange={(e) => setEditData(prev => ({ ...prev, notes: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Add notes..."
                          />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleSaveEdit(report.id)}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-all flex items-center gap-1"
                        >
                          <Save className="h-4 w-4" />
                          Save
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="bg-gray-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-700 transition-all flex items-center gap-1"
                        >
                          <X className="h-4 w-4" />
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex gap-2">
                      {report.status === 'pending' && (
                        <button
                          onClick={() => updateReportStatus(report.id, 'seen')}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-all"
                        >
                          Mark as Seen
                        </button>
                      )}
                      {report.status === 'seen' && (
                        <button
                          onClick={() => updateReportStatus(report.id, 'in-progress')}
                          className="bg-orange-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-700 transition-all"
                        >
                          Start Working
                        </button>
                      )}
                      {report.status === 'in-progress' && (
                        <button
                          onClick={() => updateReportStatus(report.id, 'resolved')}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-all"
                        >
                          Mark Resolved
                        </button>
                      )}
                      <button
                        onClick={() => handleEditReport(report.id)}
                        className="bg-gray-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-700 transition-all flex items-center gap-1"
                      >
                        <Edit3 className="h-4 w-4" />
                        Edit Details
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                        <MessageCircle className="h-4 w-4" />
                        Chat with Citizen
                      </button>
                      <button
                        onClick={() => setActiveTab('map')}
                        className="text-green-600 hover:text-green-700 font-medium flex items-center gap-1"
                      >
                        <MapPin className="h-4 w-4" />
                        View on Map
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              
              {filteredReports.length === 0 && (
                <div className="text-center py-12">
                  <Eye className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No Reports Found</h3>
                  <p className="text-gray-600">Try adjusting your search or filter criteria</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Area Map Tab */}
        {activeTab === 'map' && <AreaMap />}

        {/* Budget Tracker Tab */}
        {activeTab === 'budget' && <BudgetTracker />}

        {/* User Management Tab */}
        {activeTab === 'users' && <UserManagement />}

        {activeTab === 'communication' && (
          <div className="bg-white/60 backdrop-blur-lg rounded-xl p-8 border border-gray-200 text-center">
            <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Communication Center</h3>
            <p className="text-gray-600">Chat with citizens and manage communications</p>
          </div>
        )}

       {activeTab === 'analytics' && (
  <div className="space-y-6">
    {/* Header Section */}
    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
        <p className="text-gray-600 mt-1">Detailed insights and performance metrics</p>
      </div>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
        <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Last 90 days</option>
          <option>This year</option>
        </select>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
          Export Report
        </button>
      </div>
    </div>

    {/* Key Metrics Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        {
          title: "Avg. Resolution Time",
          value: "2.3 days",
          icon: Clock,
          iconBg: "bg-green-100",
          iconColor: "text-green-600",
          trend: { value: "12% faster", direction: "up" }
        },
        {
          title: "Citizen Satisfaction",
          value: "4.2/5",
          icon: Users,
          iconBg: "bg-blue-100",
          iconColor: "text-blue-600",
          subtitle: "Based on 284 ratings"
        },
        {
          title: "Budget Utilization",
          value: "78%",
          icon: IndianRupee,
          iconBg: "bg-purple-100",
          iconColor: "text-purple-600",
          subtitle: "₹2.34L of ₹3.00L"
        },
        {
          title: "Response Rate",
          value: "94%",
          icon: CheckCircle,
          iconBg: "bg-orange-100",
          iconColor: "text-orange-600",
          trend: { value: "5% improvement", direction: "up" }
        }
      ].map((metric, index) => (
        <div key={index} className="bg-white/60 backdrop-blur-lg rounded-xl p-5 border border-gray-200 hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm text-gray-600 font-medium">{metric.title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
              
              {metric.trend ? (
                <div className={`flex items-center gap-1 text-sm mt-2 ${
                  metric.trend.direction === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  <TrendingUp className={`h-4 w-4 ${
                    metric.trend.direction === 'down' ? 'rotate-180' : ''
                  }`} />
                  <span>{metric.trend.value}</span>
                </div>
              ) : (
                <div className="text-sm text-gray-500 mt-2">{metric.subtitle}</div>
              )}
            </div>
            <div className={`p-3 rounded-lg ${metric.iconBg}`}>
              <metric.icon className={`h-6 w-6 ${metric.iconColor}`} />
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Charts Section */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Reports Trend Chart */}
      <div className="bg-white/60 backdrop-blur-lg rounded-xl p-5 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Reports Trend (Last 30 Days)</h3>
        <div className="h-64">
          <div className="flex items-end justify-between h-48 gap-1 mb-4">
            {[65, 45, 75, 60, 80, 90, 85, 70, 95, 65, 75, 80, 70, 85, 90, 75, 65, 80, 95, 85, 75, 65, 70, 80, 90, 85, 75, 65, 80, 70].map((height, index) => (
              <div key={index} className="flex-1 flex flex-col items-center group">
                <div
                  className="w-full bg-gradient-to-t from-blue-500 to-blue-600 rounded-t-lg transition-all hover:from-blue-600 hover:to-blue-700 group-hover:shadow-lg"
                  style={{ height: `${height}%` }}
                />
                <span className="text-xs text-gray-500 mt-1">{index + 1}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-gray-600 px-2">
            <span>Oct 1</span>
            <span>Current</span>
          </div>
        </div>
      </div>

      {/* Category Distribution */}
      <div className="bg-white/60 backdrop-blur-lg rounded-xl p-5 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Reports by Category</h3>
        <div className="flex flex-col lg:flex-row items-center gap-6">
          <div className="relative w-48 h-48 flex-shrink-0">
            {/* Simplified Pie Chart */}
            <div className="absolute inset-0 rounded-full border-[16px] border-gray-200">
              <div className="absolute inset-0 rounded-full border-[16px] border-blue-500" style={{ clipPath: 'inset(0 50% 0 0)' }} />
              <div className="absolute inset-0 rounded-full border-[16px] border-green-500" style={{ clipPath: 'inset(0 0 0 50%)' }} />
              <div className="absolute inset-0 rounded-full border-[16px] border-yellow-500" style={{ clipPath: 'polygon(50% 50%, 50% 0%, 100% 0%, 100% 50%)' }} />
              <div className="absolute inset-0 rounded-full border-[16px] border-red-500" style={{ clipPath: 'polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)' }} />
            </div>
          </div>
          
          <div className="flex-1 grid grid-cols-1 gap-3 min-w-0">
            {[
              { color: 'bg-blue-500', label: 'Potholes', value: '35%', count: 47 },
              { color: 'bg-green-500', label: 'Garbage', value: '25%', count: 34 },
              { color: 'bg-yellow-500', label: 'Street Lights', value: '20%', count: 27 },
              { color: 'bg-red-500', label: 'Water Issues', value: '15%', count: 20 },
              { color: 'bg-purple-500', label: 'Others', value: '5%', count: 7 },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`w-4 h-4 rounded ${item.color}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-700 font-medium truncate">{item.label}</span>
                    <span className="font-semibold text-gray-900 flex-shrink-0 ml-2">{item.value}</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{item.count} reports</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Status Distribution */}
      <div className="bg-white/60 backdrop-blur-lg rounded-xl p-5 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Status Distribution</h3>
        <div className="space-y-5">
          {[
            { status: 'Resolved', color: 'bg-green-500', count: 85, percentage: 42 },
            { status: 'In Progress', color: 'bg-orange-500', count: 45, percentage: 22 },
            { status: 'Seen', color: 'bg-blue-500', count: 35, percentage: 17 },
            { status: 'Pending', color: 'bg-yellow-500', count: 40, percentage: 19 },
          ].map((item, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${item.color}`} />
                  <span className="text-gray-700 font-medium">{item.status}</span>
                </div>
                <div className="text-right">
                  <span className="font-semibold text-gray-900">{item.count}</span>
                  <span className="text-gray-500 text-sm ml-1">({item.percentage}%)</span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${item.color}`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Priority Analysis */}
      <div className="bg-white/60 backdrop-blur-lg rounded-xl p-5 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Priority Analysis</h3>
        <div className="space-y-3">
          {[
            { level: 'Critical (P9-P10)', color: 'bg-red-500', count: 12, trend: 'up' },
            { level: 'High (P7-P8)', color: 'bg-orange-500', count: 28, trend: 'down' },
            { level: 'Medium (P5-P6)', color: 'bg-yellow-500', count: 65, trend: 'stable' },
            { level: 'Low (P1-P4)', color: 'bg-green-500', count: 100, trend: 'up' },
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${item.color}`} />
                <span className="font-medium text-gray-700">{item.level}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-900">{item.count}</span>
                {item.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-600" />}
                {item.trend === 'down' && <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />}
                {item.trend === 'stable' && <div className="w-4 h-0.5 bg-gray-400" />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Resolution Time Chart - Full Width */}
    <div className="bg-white/60 backdrop-blur-lg rounded-xl p-5 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Average Resolution Time by Category (Days)</h3>
      <div className="space-y-4">
        {[
          { category: 'Potholes', days: 3.2, trend: 'improving' },
          { category: 'Garbage', days: 1.5, trend: 'stable' },
          { category: 'Street Lights', days: 2.8, trend: 'improving' },
          { category: 'Water Issues', days: 4.1, trend: 'worsening' },
          { category: 'Others', days: 2.3, trend: 'stable' },
        ].map((item, index) => (
          <div key={index} className="flex items-center gap-4">
            <span className="w-40 text-gray-700 font-medium flex-shrink-0">{item.category}</span>
            <div className="flex-1 bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${Math.min((item.days / 5) * 100, 100)}%` }}
              />
            </div>
            <div className="flex items-center gap-2 w-24 flex-shrink-0">
              <span className="font-semibold text-gray-900">{item.days} days</span>
              {item.trend === 'improving' && <TrendingUp className="h-4 w-4 text-green-600" />}
              {item.trend === 'worsening' && <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />}
              {item.trend === 'stable' && <div className="w-4 h-0.5 bg-gray-400" />}
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Additional Insights */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {[
        {
          title: "Top Performing Areas",
          items: [
            { area: 'Downtown Sector', rating: 4.8, resolved: 45 },
            { area: 'Green Valley', rating: 4.6, resolved: 38 },
            { area: 'River View', rating: 4.5, resolved: 32 },
          ]
        },
        {
          title: "Peak Report Times",
          items: [
            { time: 'Morning (8-11 AM)', reports: 68 },
            { time: 'Afternoon (2-5 PM)', reports: 45 },
            { time: 'Evening (6-9 PM)', reports: 82 },
          ]
        },
        {
          title: "Monthly Trends",
          items: [
            { metric: 'New Reports', current: 145, previous: 128, change: '+13%' },
            { metric: 'Resolution Rate', current: '87%', previous: '82%', change: '+5%' },
            { metric: 'Avg. Response Time', current: '2.3h', previous: '3.1h', change: '-26%' },
          ]
        }
      ].map((section, index) => (
        <div key={index} className="bg-white/60 backdrop-blur-lg rounded-xl p-5 border border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-4">{section.title}</h4>
          <div className="space-y-4">
            {section.items.map((item, itemIndex) => (
              <div key={itemIndex} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="text-gray-700 flex-1">{item.area || item.time || item.metric}</span>
                <div className="text-right">
                  {'rating' in item ? (
                    <>
                      <div className="font-semibold text-gray-900">{item.rating}/5</div>
                      <div className="text-xs text-gray-500">{item.resolved} resolved</div>
                    </>
                  ) : 'reports' in item ? (
                    <div className="space-y-1">
                      <div className="font-semibold text-gray-900">{item.reports}</div>
                      <div className="w-16 bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-gradient-to-r from-purple-500 to-purple-600 h-1.5 rounded-full"
                          style={{ width: `${(item.reports / 100) * 100}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="font-semibold text-gray-900">{item.current}</div>
                      <div className={`text-xs ${
                        item.change.startsWith('+') ? 'text-green-600' : 
                        item.change.startsWith('-') ? 'text-red-600' : 'text-gray-600'
                      }`}>
                        {item.change} from last month
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
)}
         
      </div>
    </div>
  );
};

export default AdminDashboard; 