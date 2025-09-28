import React, { useState } from 'react';
import { 
  IndianRupee, 
  TrendingUp, 
  TrendingDown, 
  PieChart, 
  Calendar,
  Filter,
  Download,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const BudgetTracker = () => {
  const { reports } = useApp();
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredReports = reports.filter(report => {
    const categoryMatch = selectedCategory === 'all' || report.category === selectedCategory;
    return categoryMatch && (report.estimatedCost || report.actualCost);
  });

  const totalEstimated = filteredReports.reduce((sum, r) => sum + (r.estimatedCost || 0), 0);
  const totalSpent = filteredReports.reduce((sum, r) => sum + (r.actualCost || 0), 0);
  const budgetUtilization = totalEstimated > 0 ? (totalSpent / totalEstimated) * 100 : 0;
  const savings = totalEstimated - totalSpent;

  const categoryBudgets = ['pothole', 'garbage', 'streetlight', 'water', 'other'].map(category => {
    const categoryReports = filteredReports.filter(r => r.category === category);
    const estimated = categoryReports.reduce((sum, r) => sum + (r.estimatedCost || 0), 0);
    const spent = categoryReports.reduce((sum, r) => sum + (r.actualCost || 0), 0);
    return {
      category,
      estimated,
      spent,
      count: categoryReports.length,
      utilization: estimated > 0 ? (spent / estimated) * 100 : 0
    };
  }).filter(item => item.estimated > 0 || item.spent > 0);

  const getUtilizationColor = utilization => {
    if (utilization > 100) return 'text-red-600 bg-red-100';
    if (utilization > 80) return 'text-orange-600 bg-orange-100';
    if (utilization > 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Budget Tracker</h2>
        <div className="flex items-center gap-4">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
            <Download className="h-4 w-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Budget Overview Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-100 p-2 rounded-lg">
              <IndianRupee className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Estimated</p>
              <p className="text-2xl font-bold text-gray-900">₹{totalEstimated.toLocaleString()}</p>
            </div>
          </div>
          <p className="text-sm text-gray-500">Planned budget allocation</p>
        </div>

        <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-orange-100 p-2 rounded-lg">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Spent</p>
              <p className="text-2xl font-bold text-gray-900">₹{totalSpent.toLocaleString()}</p>
            </div>
          </div>
          <p className="text-sm text-gray-500">Actual expenditure</p>
        </div>

        <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-lg ${savings >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
              {savings >= 0 ? (
                <TrendingDown className="h-6 w-6 text-green-600" />
              ) : (
                <TrendingUp className="h-6 w-6 text-red-600" />
              )}
            </div>
            <div>
              <p className="text-sm text-gray-600">{savings >= 0 ? 'Savings' : 'Over Budget'}</p>
              <p className={`text-2xl font-bold ${savings >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ₹{Math.abs(savings).toLocaleString()}
              </p>
            </div>
          </div>
          <p className="text-sm text-gray-500">
            {savings >= 0 ? 'Under budget' : 'Exceeded budget'}
          </p>
        </div>

        <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-purple-100 p-2 rounded-lg">
              <PieChart className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Utilization</p>
              <p className="text-2xl font-bold text-gray-900">{budgetUtilization.toFixed(1)}%</p>
            </div>
          </div>
          <p className="text-sm text-gray-500">Budget utilization rate</p>
        </div>
      </div>

      {/* Budget Utilization Chart */}
      <div className="bg-white/60 backdrop-blur-lg rounded-xl p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Budget Utilization by Category</h3>
        <div className="space-y-4">
          {categoryBudgets.map((item) => (
            <div key={item.category} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-gray-700 capitalize font-medium">{item.category}</span>
                  <span className="text-sm text-gray-500">({item.count} issues)</span>
                </div>
                <div className="text-right">
                  <span className="font-semibold text-gray-900">
                    ₹{item.spent.toLocaleString()} / ₹{item.estimated.toLocaleString()}
                  </span>
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getUtilizationColor(item.utilization)}`}>
                    {item.utilization.toFixed(1)}%
                  </span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${
                    item.utilization > 100 ? 'bg-red-500' :
                    item.utilization > 80 ? 'bg-orange-500' :
                    item.utilization > 60 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${Math.min(item.utilization, 100)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Budget Table */}
      <div className="bg-white/60 backdrop-blur-lg rounded-xl border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-900">Detailed Budget Breakdown</h3>
            <div className="flex items-center gap-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="pothole">Potholes</option>
                <option value="garbage">Garbage</option>
                <option value="streetlight">Street Lights</option>
                <option value="water">Water Issues</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Issue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estimated Cost
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actual Cost
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Variance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredReports.map((report) => {
                const variance = (report.actualCost || 0) - (report.estimatedCost || 0);
                return (
                  <tr key={report.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{report.title}</div>
                        <div className="text-sm text-gray-500">{report.location.address}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="capitalize text-sm text-gray-900">{report.category}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {report.status === 'resolved' ? (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        ) : report.status === 'in-progress' ? (
                          <Clock className="h-4 w-4 text-orange-600" />
                        ) : (
                          <AlertCircle className="h-4 w-4 text-yellow-600" />
                        )}
                        <span className="capitalize text-sm text-gray-900">{report.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ₹{(report.estimatedCost || 0).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {report.actualCost ? `₹${report.actualCost.toLocaleString()}` : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {report.actualCost ? (
                        <span className={`text-sm font-medium ${
                          variance > 0 ? 'text-red-600' : variance < 0 ? 'text-green-600' : 'text-gray-600'
                        }`}>
                          {variance > 0 ? '+' : ''}₹{variance.toLocaleString()}
                        </span>
                      ) : (
                        <span className="text-sm text-gray-500">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(report.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredReports.length === 0 && (
          <div className="text-center py-12">
            <IndianRupee className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Budget Data</h3>
            <p className="text-gray-600">No reports with budget information found for the selected filters</p>
          </div>
        )}
      </div>

      {/* Budget Alerts */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="h-6 w-6 text-yellow-600" />
            <h3 className="text-lg font-semibold text-yellow-800">Budget Alerts</h3>
          </div>
          <div className="space-y-2">
            {categoryBudgets.filter(item => item.utilization > 80).map(item => (
              <div key={item.category} className="text-sm text-yellow-700">
                • <span className="capitalize">{item.category}</span> category is at {item.utilization.toFixed(1)}% utilization
              </div>
            ))}
            {categoryBudgets.filter(item => item.utilization > 80).length === 0 && (
              <p className="text-sm text-yellow-700">No budget alerts at this time</p>
            )}
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="h-6 w-6 text-blue-600" />
            <h3 className="text-lg font-semibold text-blue-800">Budget Planning</h3>
          </div>
          <div className="space-y-2 text-sm text-blue-700">
            <p>• Average cost per pothole repair: ₹{Math.round(totalSpent / Math.max(filteredReports.length, 1)).toLocaleString()}</p>
            <p>• Projected monthly budget: ₹{Math.round(totalSpent * 1.2).toLocaleString()}</p>
            <p>• Cost efficiency: {budgetUtilization < 100 ? 'On track' : 'Needs attention'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetTracker;