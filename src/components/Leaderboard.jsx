import React, { useState } from 'react';
import { 
  Trophy, 
  Medal, 
  Star, 
  Award, 
  TrendingUp, 
  Users,
  Crown,
  Target,
  Zap,
  Calendar,
  Clock,
  Shield,
  Flame,
  Sparkles,
  Gift
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

const Leaderboard = () => {
  const { leaderboard } = useApp();
  const { user } = useAuth();
  const [activeFilter, setActiveFilter] = useState('all');
  const [showRewards, setShowRewards] = useState(false);

  // Mock monthly rewards data
  const monthlyRewards = [
    {
      id: 1,
      title: "Top Reporter of the Month",
      description: "Most active citizen reporter",
      reward: "₹5,000 + Recognition Certificate",
      icon: Crown,
      color: "from-yellow-500 to-yellow-600"
    },
    {
      id: 2,
      title: "Community Champion",
      description: "Highest quality reports",
      reward: "₹3,000 + Badge",
      icon: Shield,
      color: "from-purple-500 to-purple-600"
    },
    {
      id: 3,
      title: "Consistent Contributor",
      description: "Regular weekly reporting",
      reward: "₹1,000 + Appreciation",
      icon: Flame,
      color: "from-orange-500 to-orange-600"
    }
  ];

  // Mock streak data
  const getStreakInfo = (userId) => {
    const streaks = {
      '1': { current: 7, longest: 15, lastActive: '2024-01-20' },
      '2': { current: 3, longest: 12, lastActive: '2024-01-19' },
      '3': { current: 0, longest: 8, lastActive: '2024-01-15' },
      '4': { current: 5, longest: 10, lastActive: '2024-01-20' },
      '5': { current: 2, longest: 6, lastActive: '2024-01-18' }
    };
    return streaks[userId] || { current: 0, longest: 0, lastActive: 'Never' };
  };

  const getRankIcon = rank => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-orange-500" />;
      default:
        return <span className="text-lg font-bold text-gray-600">#{rank}</span>;
    }
  };

  const getRankColor = rank => {
    switch (rank) {
      case 1:
        return 'from-yellow-400 to-yellow-600';
      case 2:
        return 'from-gray-300 to-gray-500';
      case 3:
        return 'from-orange-400 to-orange-600';
      default:
        return 'from-blue-400 to-blue-600';
    }
  };

  const getBadgeColor = badge => {
    if (badge.includes('Gold')) return 'from-yellow-500 to-yellow-600';
    if (badge.includes('Silver')) return 'from-gray-400 to-gray-600';
    if (badge.includes('Bronze')) return 'from-orange-500 to-orange-600';
    return 'from-blue-500 to-blue-600';
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">🏆 Community Leaderboard</h2>
        <p className="text-gray-600">
          Top civic heroes making their communities better
        </p>
      </div>

      {/* Current User Stats */}
      {user && (
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl p-6 text-white mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold">{user.name.charAt(0)}</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">{user.name}</h3>
                <p className="text-purple-100">{user.level}</p>
                <div className="flex items-center gap-4 mt-2 text-sm">
                  <span className="flex items-center gap-1">
                    <Trophy className="h-4 w-4" />
                    Rank #{user.rank}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-4 w-4" />
                    {user.points} points
                  </span>
                  <span className="flex items-center gap-1">
                    <Target className="h-4 w-4" />
                    {user.totalReports} reports
                  </span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-white/20 rounded-lg p-3">
                <p className="text-2xl font-bold">#{user.rank}</p>
                <p className="text-sm text-purple-100">Your Rank</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex space-x-2 overflow-x-auto mb-6">
        {[
          { id: 'all', label: 'All Time', icon: Trophy },
          { id: 'monthly', label: 'This Month', icon: TrendingUp },
          { id: 'weekly', label: 'This Week', icon: Zap },
        ].map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeFilter === filter.id
                ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg'
                : 'text-gray-600 hover:text-purple-600 hover:bg-gray-100'
            }`}
          >
            <filter.icon className="h-5 w-5" />
            {filter.label}
          </button>
        ))}
      </div>

      {/* Top 3 Podium */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {leaderboard.slice(0, 3).map((leader, index) => (
          <div
            key={leader.id}
            className={`bg-gradient-to-br ${getRankColor(leader.rank)} rounded-xl p-6 text-white text-center transform hover:scale-105 transition-all ${
              index === 0 ? 'md:order-2 md:scale-110' : index === 1 ? 'md:order-1' : 'md:order-3'
            }`}
          >
            <div className="mb-4">
              {getRankIcon(leader.rank)}
            </div>
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold">{leader.name.charAt(0)}</span>
            </div>
            <h3 className="text-xl font-bold mb-1">{leader.name}</h3>
            <p className="text-sm opacity-90 mb-3">{leader.level}</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Points:</span>
                <span className="font-bold">{leader.points}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Reports:</span>
                <span className="font-bold">{leader.totalReports}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Success Rate:</span>
                <span className="font-bold">
                  {leader.totalReports > 0 ? Math.round((leader.resolvedReports / leader.totalReports) * 100) : 0}%
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-1 mt-4 justify-center">
              {leader.badges.slice(0, 2).map((badge, badgeIndex) => (
                <span
                  key={badgeIndex}
                  className="bg-white/20 text-xs px-2 py-1 rounded-full"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Full Leaderboard */}
      <div className="bg-white/60 backdrop-blur-lg rounded-xl border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Users className="h-6 w-6 text-purple-600" />
            Complete Rankings
          </h3>
        </div>
        
        <div className="divide-y divide-gray-200">
          {leaderboard.map((leader) => (
            <div
              key={leader.id}
              className={`p-6 hover:bg-gray-50 transition-colors ${
                user?.id === leader.id ? 'bg-purple-50 border-l-4 border-purple-600' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12">
                    {getRankIcon(leader.rank)}
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    {leader.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      {leader.name}
                      {user?.id === leader.id && (
                        <span className="bg-purple-100 text-purple-600 text-xs px-2 py-1 rounded-full">
                          You
                        </span>
                      )}
                    </h4>
                    <p className="text-gray-600">{leader.level}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {leader.badges.map((badge, badgeIndex) => (
                        <span
                          key={badgeIndex}
                          className={`bg-gradient-to-r ${getBadgeColor(badge)} text-white text-xs px-2 py-1 rounded-full`}
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-purple-600">{leader.points}</p>
                      <p className="text-xs text-gray-500">Points</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-blue-600">{leader.totalReports}</p>
                      <p className="text-xs text-gray-500">Reports</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-green-600">
                        {leader.totalReports > 0 ? Math.round((leader.resolvedReports / leader.totalReports) * 100) : 0}%
                      </p>
                      <p className="text-xs text-gray-500">Success</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievement Info */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Award className="h-6 w-6 text-purple-600" />
          How to Earn Points & Badges
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Point System:</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Report an issue: +10 points</li>
              <li>• Issue gets resolved: +20 points</li>
              <li>• High priority issue: +5 bonus</li>
              <li>• Spam report: -10 points</li>
              <li>• Community feedback: +5 points</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Badge Levels:</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• <span className="text-orange-600">Bronze Reporter:</span> 5+ reports</li>
              <li>• <span className="text-gray-600">Silver Reporter:</span> 15+ reports</li>
              <li>• <span className="text-yellow-600">Gold Civic Hero:</span> 50+ reports</li>
              <li>• <span className="text-purple-600">Community Champion:</span> 100+ points</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;