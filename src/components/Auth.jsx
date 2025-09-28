import React, { useState } from 'react';
import { Eye, Mail, Lock, User, Phone, ArrowLeft, Shield, Home, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

function Auth({ mode }) {
  const { login, signup } = useAuth();
  const { setCurrentView } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'citizen'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (mode === 'login') {
        await login({ email: formData.email, password: formData.password, role: formData.role });
        setCurrentView(formData.role === 'citizen' ? 'citizen-dashboard' : 'admin-dashboard');
      } else {
        await signup(formData);
        setCurrentView('citizen-dashboard');
      }
    } catch (err) {
      setError('Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const getRoleColor = (role) => {
    const colors = {
      citizen: 'from-emerald-500 to-teal-600',
      local_admin: 'from-blue-500 to-cyan-600',
      staff_admin: 'from-purple-500 to-indigo-600',
      super_admin: 'from-rose-500 to-pink-600'
    };
    return colors[role] || colors.citizen;
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-300 to-blue-700  flex items-center justify-center p-4 relative">
      {/* Option 1: Floating Close Button (Top Right) */}
      <button
        onClick={() => setCurrentView('home')}
        className="absolute top-6 right-6 p-3 text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-700/50 rounded-xl backdrop-blur-sm border border-slate-700/50 transition-all duration-300 group"
        title="Close"
      >
        <X className="h-5 w-5 group-hover:scale-110 transition-transform" />
      </button>

      {/* Option 2: Home Icon Button (Top Left) */}
      <button
        onClick={() => setCurrentView('home')}
        className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2.5 text-slate-300 hover:text-white bg-slate-800/50 hover:bg-slate-700/50 rounded-xl backdrop-blur-sm border border-slate-700/50 transition-all duration-300 group"
      >
        <Home className="h-4 w-4 group-hover:scale-110 transition-transform" />
        <span className="text-sm font-medium">Home</span>
      </button>

      <div className="w-full max-w-md">
        {/* Header - Removed Back Button from here */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-gradient-to-r from-emerald-400 to-cyan-400 p-3 rounded-2xl shadow-lg">
              <Eye className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
              Smart Civic Eye
            </h1>
          </div>
          <h2 className="text-4xl font-bold text-white mb-3">
            {mode === 'login' ? 'Welcome Back' : 'Join the Community'}
          </h2>
          <p className="text-slate-300 text-lg">
            {mode === 'login' 
              ? 'Sign in to continue reporting and tracking civic issues' 
              : 'Start making your city better today'
            }
          </p>
        </div>

        {/* Auth Form */}
        <div className="bg-slate-800/60 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-slate-700/50">
          {error && (
            <div className="bg-red-500/20 border border-red-400/30 text-red-200 px-4 py-3 rounded-xl mb-6 flex items-center gap-2">
              <Shield className="h-4 w-4" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3">
                I am a
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className={`w-full px-4 py-3.5 bg-slate-700/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-white transition-all backdrop-blur-sm ${getRoleColor(formData.role)} bg-gradient-to-r bg-opacity-10`}
                required
              >
                <option value="citizen" className="bg-slate-800">Citizen</option>
                <option value="local_admin" className="bg-slate-800">Local Admin</option>
                <option value="staff_admin" className="bg-slate-800">Staff Admin</option>
                <option value="super_admin" className="bg-slate-800">Super Admin</option>
              </select>
            </div>

            {/* Name (Signup only) */}
            {mode === 'signup' && (
              <div className="relative">
                <User className="h-5 w-5 text-slate-400 absolute left-4 top-4" />
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-700/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-white placeholder-slate-400 transition-all backdrop-blur-sm"
                  required
                />
              </div>
            )}

            {/* Email */}
            <div className="relative">
              <Mail className="h-5 w-5 text-slate-400 absolute left-4 top-4" />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full pl-12 pr-4 py-3.5 bg-slate-700/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-white placeholder-slate-400 transition-all backdrop-blur-sm"
                required
              />
            </div>

            {/* Phone (Signup only) */}
            {mode === 'signup' && (
              <div className="relative">
                <Phone className="h-5 w-5 text-slate-400 absolute left-4 top-4" />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-700/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-white placeholder-slate-400 transition-all backdrop-blur-sm"
                  required
                />
              </div>
            )}

            {/* Password */}
            <div className="relative">
              <Lock className="h-5 w-5 text-slate-400 absolute left-4 top-4" />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full pl-12 pr-4 py-3.5 bg-slate-700/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-white placeholder-slate-400 transition-all backdrop-blur-sm"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyan-500 to-emerald-500 text-white py-4 rounded-xl font-semibold hover:from-cyan-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg hover:shadow-cyan-500/25"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Please wait...
                </div>
              ) : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          {/* Auth Toggle */}
          <div className="mt-8 text-center border-t border-slate-700/50 pt-6">
            <p className="text-slate-400">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => setCurrentView(mode === 'login' ? 'signup' : 'login')}
                className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors hover:underline"
              >
                {mode === 'login' ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>

          {/* Option 3: Simple Text Link at Bottom */}
          <div className="mt-6 text-center">
            <button
              onClick={() => setCurrentView('home')}
              className="text-slate-400 hover:text-cyan-300 text-sm transition-colors inline-flex items-center gap-1 group"
            >
              <Home className="h-3 w-3 group-hover:scale-110 transition-transform" />
              Return to Homepage
            </button>
          </div>
        </div>

       
     
      </div>
    </div>
  );
}

export default Auth;