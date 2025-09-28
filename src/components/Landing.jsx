import React from 'react';
import Navbar from './Navbar'; // Correct path se import karein
import { 
  Eye,
  Camera, Shield, Users, Award, BarChart3, MessageCircle,
  ArrowRight, CheckCircle, MapPin 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

const Landing = () => {
  const { setCurrentView } = useApp();
  const { user } = useAuth();

  const handleGetStarted = () => {
    if (user) {
      setCurrentView(user.role === 'citizen' ? 'citizen-dashboard' : 'admin-dashboard');
    } else {
      setCurrentView('login');
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBD4]">
      <Navbar user={user} setCurrentView={setCurrentView} handleGetStarted={handleGetStarted} />

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Transform Your City with
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent"> Smart Reporting</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Report civic issues instantly with AI-powered detection, track progress in real-time, 
            and earn rewards for making your community better.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
            >
              Start Reporting Issues
              <ArrowRight className="h-5 w-5" />
            </button>
            <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300">
              Watch Demo
            </button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-3 rounded-xl w-fit mb-6">
              <Camera className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Instant Reporting</h3>
            <p className="text-gray-600 leading-relaxed">
              Capture issues with your camera, automatically detect location, and get AI-powered classification.
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="bg-gradient-to-r from-green-500 to-green-600 p-3 rounded-xl w-fit mb-6">
              <BarChart3 className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Smart Analytics</h3>
            <p className="text-gray-600 leading-relaxed">
              Priority-based routing, real-time tracking, and comprehensive dashboard for authorities.
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-3 rounded-xl w-fit mb-6">
              <Award className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Reward System</h3>
            <p className="text-gray-600 leading-relaxed">
              Earn points, unlock badges, and compete on leaderboards for making your community better.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white/60 backdrop-blur-lg py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Simple steps to make your city better</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">1</div>
              <div className="bg-blue-100 p-3 rounded-xl w-fit mx-auto mb-4">
                <Camera className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Capture Issue</h3>
              <p className="text-gray-600">Take a photo of the problem with automatic location tagging</p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-r from-green-600 to-green-700 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">2</div>
              <div className="bg-green-100 p-3 rounded-xl w-fit mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">AI Verification</h3>
              <p className="text-gray-600">Smart system detects spam and assigns priority scores</p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">3</div>
              <div className="bg-orange-100 p-3 rounded-xl w-fit mx-auto mb-4">
                <Users className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Authority Action</h3>
              <p className="text-gray-600">Reports routed to relevant departments for quick resolution</p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">4</div>
              <div className="bg-purple-100 p-3 rounded-xl w-fit mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Track Progress</h3>
              <p className="text-gray-600">Get real-time updates and earn points for genuine reports</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Why Choose Smart Civic Eye?</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Transparent Process</h3>
                    <p className="text-gray-600">Track your reports from submission to resolution with complete transparency.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Precise Location</h3>
                    <p className="text-gray-600">Automatic GPS tagging ensures authorities know exactly where to act.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-2 rounded-lg">
                    <MessageCircle className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Direct Communication</h3>
                    <p className="text-gray-600">Chat directly with authorities and get real-time updates on your reports.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <Award className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Gamified Experience</h3>
                    <p className="text-gray-600">Earn points, unlock badges, and compete on leaderboards.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8">
              <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-green-600 rounded-full"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Municipal Corporation</h4>
                    <p className="text-sm text-gray-600">Central Delhi District</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Reports Resolved</span>
                    <span className="font-semibold text-green-600">1,247</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Average Response</span>
                    <span className="font-semibold text-blue-600">2.3 hours</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Citizen Satisfaction</span>
                    <span className="font-semibold text-purple-600">94%</span>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <p className="text-gray-600 italic">"Smart Civic Eye has revolutionized how we handle citizen complaints. Response time improved by 60%!"</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#f1f1de] py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold  text-gray-900  mb-6">Ready to Make Your City Better?</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Join thousands of citizens already making a difference in their communities.
          </p>
          <button
            onClick={handleGetStarted}
            className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Start Reporting Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-red-800 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="bg-gradient-to-r from-blue-600 to-green-600 p-2 rounded-xl">
              <Eye className="h-8 w-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Smart Civic Eye</h3>
              <p className="text-gray-400 text-sm">Building Better Communities</p>
            </div>
          </div>
          <div className="text-center text-gray-400">
            <p>&copy; 2024 Smart Civic Eye. All rights reserved. Made with ❤️ for better communities.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
