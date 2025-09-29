import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import PriorityFilters from './components/PriorityFilters';
import IssueCard from './components/IssueCard';
import PerformanceMetrics from './components/PerformanceMetrics';
import AssignmentModal from './components/AssignmentModal';
import ChatInterface from './components/ChatInterface';
import AnalyticsChart from './components/AnalyticsChart';

const PriorityDashboard = () => {
  const [filters, setFilters] = useState({
    priority: 'all',
    status: 'all',
    category: 'all',
    department: 'all'
  });

  const [selectedIssues, setSelectedIssues] = useState([]);
  const [assignmentModal, setAssignmentModal] = useState({ isOpen: false, issue: null });
  const [chatModal, setChatModal] = useState({ isOpen: false, issue: null });
  const [currentView, setCurrentView] = useState('grid');
  const [activeTab, setActiveTab] = useState('dashboard'); // New state for tabs

  // Mock data for issues
  const mockIssues = [
    {
      id: 'ISS-2023-001',
      title: 'Large Pothole on MG Road',
      description: 'Deep pothole causing vehicle damage and traffic congestion. Multiple complaints received from citizens. Urgent repair needed before monsoon season.',
      priority: 'critical',
      status: 'pending',
      category: 'infrastructure',
      department: 'public-works',
      location: 'MG Road, Sector 14',
      reportedBy: 'Rajesh Kumar',
      reportedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      aiScore: 95,
      urgency: 9,
      impact: 8,
      complexity: 6,
      assignedTo: null,
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&h=300&fit=crop'
      ]
    },
    {
      id: 'ISS-2023-002',
      title: 'Overflowing Garbage Bins',
      description: 'Multiple garbage bins overflowing in residential area. Attracting stray animals and creating health hazards for residents.',
      priority: 'high',
      status: 'assigned',
      category: 'sanitation',
      department: 'sanitation',
      location: 'Green Park Colony',
      reportedBy: 'Priya Sharma',
      reportedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
      aiScore: 82,
      urgency: 7,
      impact: 8,
      complexity: 4,
      assignedTo: 'John Doe',
      images: [
        'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=300&fit=crop'
      ]
    },
    {
      id: 'ISS-2023-003',
      title: 'Broken Street Light',
      description: 'Street light not working for past week. Creating safety concerns for pedestrians and vehicles during night hours.',
      priority: 'medium',
      status: 'in-progress',
      category: 'utilities',
      department: 'utilities',
      location: 'Park Street Junction',
      reportedBy: 'Amit Patel',
      reportedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
      aiScore: 68,
      urgency: 6,
      impact: 7,
      complexity: 5,
      assignedTo: 'Jane Smith',
      images: [
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop'
      ]
    },
    {
      id: 'ISS-2023-004',
      title: 'Illegal Parking Issue',
      description: 'Vehicles parked illegally blocking emergency access route. Regular occurrence causing traffic disruption.',
      priority: 'medium',
      status: 'pending',
      category: 'traffic',
      department: 'traffic-police',
      location: 'Hospital Road',
      reportedBy: 'Sunita Gupta',
      reportedAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
      aiScore: 71,
      urgency: 5,
      impact: 6,
      complexity: 3,
      assignedTo: null,
      images: []
    },
    {
      id: 'ISS-2023-005',
      title: 'Water Leakage from Main Pipeline',
      description: 'Major water leakage causing road damage and water wastage. Affecting water supply to nearby residential areas.',
      priority: 'high',
      status: 'assigned',
      category: 'utilities',
      department: 'utilities',
      location: 'Central Avenue',
      reportedBy: 'Vikram Singh',
      reportedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
      aiScore: 88,
      urgency: 8,
      impact: 9,
      complexity: 7,
      assignedTo: 'Mike Johnson',
      images: [
        'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=300&fit=crop'
      ]
    },
    {
      id: 'ISS-2023-006',
      title: 'Tree Branch Blocking Road',
      description: 'Large tree branch fallen across road after recent storm. Partially blocking traffic and creating safety hazard.',
      priority: 'low',
      status: 'resolved',
      category: 'environment',
      department: 'environment',
      location: 'Oak Street',
      reportedBy: 'Meera Joshi',
      reportedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      aiScore: 45,
      urgency: 4,
      impact: 5,
      complexity: 3,
      assignedTo: 'Sarah Wilson',
      images: [
        'https://images.unsplash.com/photo-1574263867128-a3d5c1b1deaa?w=400&h=300&fit=crop'
      ]
    }
  ];

  // Mock performance metrics
  const performanceMetrics = {
    totalIssues: 156,
    resolvedToday: 23,
    avgResponseTime: 2.4,
    satisfactionScore: 87
  };

  // Filter issues based on current filters
  const filteredIssues = mockIssues?.filter(issue => {
    if (filters?.priority !== 'all' && issue?.priority !== filters?.priority) return false;
    if (filters?.status !== 'all' && issue?.status !== filters?.status) return false;
    if (filters?.category !== 'all' && issue?.category !== filters?.category) return false;
    if (filters?.department !== 'all' && issue?.department !== filters?.department) return false;
    return true;
  });

  // Analytics Data from AdminDashboard
  const stats = {
    total: mockIssues.length,
    pending: mockIssues.filter(r => r.status === 'pending').length,
    inProgress: mockIssues.filter(r => r.status === 'in-progress').length,
    resolved: mockIssues.filter(r => r.status === 'resolved').length,
    highPriority: mockIssues.filter(r => r.priority === 'critical' || r.priority === 'high').length,
    totalBudget: 1250000, // Mock budget data
    spentBudget: 875000, // Mock spent data
  };

  const handleIssueSelect = (issueId, isSelected) => {
    if (isSelected) {
      setSelectedIssues([...selectedIssues, issueId]);
    } else {
      setSelectedIssues(selectedIssues?.filter(id => id !== issueId));
    }
  };

  const handleBulkAction = (action, issueIds) => {
    console.log(`Bulk ${action} for issues:`, issueIds);
    // Implement bulk action logic here
    setSelectedIssues([]);
  };

  const handleAssignIssue = (issueId) => {
    const issue = mockIssues?.find(i => i?.id === issueId);
    setAssignmentModal({ isOpen: true, issue });
  };

  const handleAssignment = (issueId, assignmentData) => {
    console.log('Assigning issue:', issueId, assignmentData);
    // Implement assignment logic here
  };

  const handleUpdateStatus = (issueId, newStatus) => {
    console.log('Updating status:', issueId, newStatus);
    // Implement status update logic here
  };

  const handleOpenChat = (issueId) => {
    const issue = mockIssues?.find(i => i?.id === issueId);
    setChatModal({ isOpen: true, issue });
  };

  // Render Analytics Content
  const renderAnalyticsContent = () => {
    return (
      <div className="space-y-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-6 gap-6">
          <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Icon name="Eye" size={24} color="var(--color-primary)" />
              </div>
              <div>
                <p className="text-sm text-text-secondary">Total Reports</p>
                <p className="text-2xl font-bold text-text-primary">{stats.total}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-success text-sm">
              <Icon name="TrendingUp" size={16} />
              <span>+12% from last month</span>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-yellow-100 p-2 rounded-lg">
                <Icon name="Clock" size={24} color="var(--color-warning)" />
              </div>
              <div>
                <p className="text-sm text-text-secondary">Pending</p>
                <p className="text-2xl font-bold text-text-primary">{stats.pending}</p>
              </div>
            </div>
            <p className="text-sm text-text-secondary">Needs immediate attention</p>
          </div>

          <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-orange-100 p-2 rounded-lg">
                <Icon name="AlertTriangle" size={24} color="var(--color-orange)" />
              </div>
              <div>
                <p className="text-sm text-text-secondary">In Progress</p>
                <p className="text-2xl font-bold text-text-primary">{stats.inProgress}</p>
              </div>
            </div>
            <p className="text-sm text-text-secondary">Being worked on</p>
          </div>

          <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-green-100 p-2 rounded-lg">
                <Icon name="CheckCircle" size={24} color="var(--color-success)" />
              </div>
              <div>
                <p className="text-sm text-text-secondary">Resolved</p>
                <p className="text-2xl font-bold text-text-primary">{stats.resolved}</p>
              </div>
            </div>
            <p className="text-sm text-text-secondary">Successfully completed</p>
          </div>

          <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-red-100 p-2 rounded-lg">
                <Icon name="AlertTriangle" size={24} color="var(--color-error)" />
              </div>
              <div>
                <p className="text-sm text-text-secondary">High Priority</p>
                <p className="text-2xl font-bold text-text-primary">{stats.highPriority}</p>
              </div>
            </div>
            <p className="text-sm text-text-secondary">Urgent attention needed</p>
          </div>

          <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Icon name="IndianRupee" size={24} color="var(--color-purple)" />
              </div>
              <div>
                <p className="text-sm text-text-secondary">Budget Used</p>
                <p className="text-2xl font-bold text-text-primary">
                  {stats.totalBudget > 0 ? Math.round((stats.spentBudget / stats.totalBudget) * 100) : 0}%
                </p>
              </div>
            </div>
            <p className="text-sm text-text-secondary">₹{stats.spentBudget.toLocaleString()} spent</p>
          </div>
        </div>

        {/* Quick Analytics */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-slate-200">
            <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <Icon name="Clock" size={20} color="var(--color-warning)" />
              Urgent Actions Required
            </h3>
            <div className="space-y-3">
              {mockIssues.filter(r => (r.priority === 'critical' || r.priority === 'high') && r.status === 'pending').slice(0, 3).map(issue => (
                <div key={issue.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div>
                    <p className="font-medium text-text-primary text-sm">{issue.title}</p>
                    <p className="text-xs text-text-secondary">{issue.location}</p>
                  </div>
                  <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs font-medium">
                    {issue.priority}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setActiveTab('dashboard')}
              className="w-full mt-4 bg-error text-white py-2 rounded-lg font-medium hover:bg-red-700 transition-all"
            >
              View All Urgent
            </button>
          </div>

          <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-slate-200">
            <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <Icon name="Calendar" size={20} color="var(--color-primary)" />
              Today's Activity
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">New Reports</span>
                <span className="font-semibold text-primary">
                  {mockIssues.filter(r => new Date(r.reportedAt).toDateString() === new Date().toDateString()).length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Resolved Today</span>
                <span className="font-semibold text-success">
                  {mockIssues.filter(r => r.status === 'resolved' && new Date().toDateString() === new Date().toDateString()).length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Response Rate</span>
                <span className="font-semibold text-purple-600">94%</span>
              </div>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-slate-200">
            <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <Icon name="TrendingUp" size={20} color="var(--color-success)" />
              Performance Metrics
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Avg Response Time</span>
                <span className="font-semibold text-primary">2.3h</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Resolution Rate</span>
                <span className="font-semibold text-success">87%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Citizen Satisfaction</span>
                <span className="font-semibold text-purple-600">4.2/5</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Analytics Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-slate-200">
            <h3 className="text-xl font-bold text-text-primary mb-6">Category Distribution</h3>
            <div className="space-y-4">
              {['infrastructure', 'sanitation', 'utilities', 'traffic', 'environment'].map(category => {
                const count = mockIssues.filter(r => r.category === category).length;
                const percentage = mockIssues.length > 0 ? (count / mockIssues.length) * 100 : 0;
                return (
                  <div key={category} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-text-primary capitalize">{category}</span>
                      <span className="font-semibold text-text-primary">{count}</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-slate-200">
            <h3 className="text-xl font-bold text-text-primary mb-6">Recent Activity</h3>
            <div className="space-y-3">
              {mockIssues.slice(0, 5).map(issue => (
                <div key={issue.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <div className={`w-3 h-3 rounded-full ${
                    issue.status === 'resolved' ? 'bg-success' :
                    issue.status === 'in-progress' ? 'bg-warning' :
                    issue.status === 'assigned' ? 'bg-primary' : 'bg-error'
                  }`}></div>
                  <div className="flex-1">
                    <p className="font-medium text-text-primary text-sm">{issue.title}</p>
                    <p className="text-xs text-text-secondary">
                      {new Date(issue.reportedAt).toLocaleDateString()} • {issue.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Advanced Analytics Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnalyticsChart 
            chartType="bar"
            title="Issues by Priority"
            description="Distribution of issues across priority levels"
            data={mockIssues}
          />
          <AnalyticsChart 
            chartType="line"
            title="Resolution Trends"
            description="Issue resolution over time"
            data={mockIssues}
          />
          <AnalyticsChart 
            chartType="pie"
            title="Department Workload"
            description="Issues by department"
            data={mockIssues}
          />
        </div>
      </div>
    );
  };

  // Render Dashboard Content
  const renderDashboardContent = () => {
    return (
      <>
        {/* Performance Metrics */}
        <PerformanceMetrics metrics={performanceMetrics} />

        {/* Priority Filters */}
        <PriorityFilters
          filters={filters}
          onFiltersChange={setFilters}
          onBulkAction={handleBulkAction}
        />

        {/* Analytics Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          <AnalyticsChart 
            chartType="bar"
            title="Issues by Priority"
            description="Distribution of issues across priority levels"
            data={filteredIssues}
          />
          <AnalyticsChart 
            chartType="line"
            title="Resolution Trends"
            description="Issue resolution over time"
            data={filteredIssues}
          />
          <AnalyticsChart 
            chartType="pie"
            title="Department Workload"
            description="Issues by department"
            data={filteredIssues}
          />
        </div>

        {/* Issues Section */}
        <div className="bg-white rounded-lg shadow-civic border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Icon name="AlertCircle" size={20} color="var(--color-primary)" />
              <h2 className="text-xl font-semibold text-text-primary">
                Priority Issues ({filteredIssues?.length})
              </h2>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm text-text-secondary">
                {selectedIssues?.length} selected
              </span>
              <Button
                variant="ghost"
                size="sm"
                iconName="RefreshCw"
                onClick={() => window.location?.reload()}
              >
                Refresh
              </Button>
            </div>
          </div>

          {filteredIssues?.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Search" size={24} color="var(--color-text-secondary)" />
              </div>
              <h3 className="text-lg font-medium text-text-primary mb-2">No Issues Found</h3>
              <p className="text-text-secondary mb-4">
                No issues match your current filter criteria.
              </p>
              <Button
                variant="outline"
                onClick={() => setFilters({ priority: 'all', status: 'all', category: 'all', department: 'all' })}
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className={`grid gap-6 ${
              currentView === 'grid' ?'grid-cols-1 lg:grid-cols-2' :'grid-cols-1'
            }`}>
              {filteredIssues?.map((issue) => (
                <IssueCard
                  key={issue?.id}
                  issue={issue}
                  isSelected={selectedIssues?.includes(issue?.id)}
                  onSelect={handleIssueSelect}
                  onAssign={handleAssignIssue}
                  onUpdateStatus={handleUpdateStatus}
                  onChat={handleOpenChat}
                />
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-lg shadow-civic border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link to="/report-creation-screen">
              <Button
                variant="outline"
                fullWidth
                iconName="Plus"
                iconPosition="left"
                className="h-12"
              >
                New Issue Report
              </Button>
            </Link>
            
            <Link to="/issue-tracking-screen">
              <Button
                variant="outline"
                fullWidth
                iconName="Search"
                iconPosition="left"
                className="h-12"
              >
                Track Issues
              </Button>
            </Link>
            
            <Link to="/community-map-screen">
              <Button
                variant="outline"
                fullWidth
                iconName="Map"
                iconPosition="left"
                className="h-12"
              >
                Community Map
              </Button>
            </Link>
            
            <Button
              variant="outline"
              fullWidth
              iconName="BarChart3"
              iconPosition="left"
              className="h-12"
              onClick={() => setActiveTab('analytics')}
            >
              Analytics
            </Button>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center shadow-civic">
                <Icon name="AlertTriangle" size={24} color="white" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gradient-civic">Priority Dashboard</h1>
                <p className="text-text-secondary">AI-powered issue management and resolution tracking</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-white rounded-lg border border-slate-200 p-1">
                <Button
                  variant={currentView === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  iconName="Grid3X3"
                  onClick={() => setCurrentView('grid')}
                />
                <Button
                  variant={currentView === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  iconName="List"
                  onClick={() => setCurrentView('list')}
                />
              </div>
              
              <Link to="/admin-login-screen">
                <Button
                  variant="outline"
                  iconName="Settings"
                  iconPosition="left"
                >
                  Admin Settings
                </Button>
              </Link>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-6 mb-8 overflow-x-auto">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: 'Grid3X3' },
              { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                    : 'text-text-secondary hover:text-primary hover:bg-slate-100'
                }`}
              >
                <Icon name={tab.icon} size={20} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content based on active tab */}
          {activeTab === 'dashboard' ? renderDashboardContent() : renderAnalyticsContent()}
        </div>
      </div>

      {/* Assignment Modal */}
      <AssignmentModal
        isOpen={assignmentModal?.isOpen}
        onClose={() => setAssignmentModal({ isOpen: false, issue: null })}
        issue={assignmentModal?.issue}
        onAssign={handleAssignment}
      />

      {/* Chat Interface */}
      <ChatInterface
        isOpen={chatModal?.isOpen}
        onClose={() => setChatModal({ isOpen: false, issue: null })}
        issue={chatModal?.issue}
      />

      {/* Trust Indicators */}
      <div className="trust-indicator bottom-4 right-4 hidden xl:flex items-center space-x-2 px-4 py-2 bg-white/95 backdrop-blur-md rounded-full text-sm text-success font-medium shadow-civic">
        <Icon name="Shield" size={16} color="var(--color-success)" />
        <span>Secure Admin Portal</span>
      </div>
    </div>
  );
};

export default PriorityDashboard;