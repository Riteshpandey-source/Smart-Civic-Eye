import React, { useState } from 'react';
import { Send, ArrowLeft, Clock, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

function ReportChat({ reportId, onBack }) {
  const { user } = useAuth();
  const { reports, chatMessages, addChatMessage } = useApp();
  const [message, setMessage] = useState('');

  const report = reports.find(r => r.id === reportId);
  const reportMessages = chatMessages.filter(m => m.reportId === reportId);

  // Demo messages
  const mockMessages = [
    {
      id: '1',
      reportId,
      senderId: 'admin1',
      senderName: 'Municipal Officer',
      message: 'Thank you for reporting this issue. We have assigned it to our maintenance team.',
      timestamp: '2024-01-15T10:45:00Z',
      isAdmin: true,
    },
    {
      id: '2',
      reportId,
      senderId: user?.id || '',
      senderName: user?.name || '',
      message: "When can I expect this to be fixed? It's causing traffic problems.",
      timestamp: '2024-01-15T11:30:00Z',
      isAdmin: false,
    },
    {
      id: '3',
      reportId,
      senderId: 'admin1',
      senderName: 'Municipal Officer',
      message: 'Our team will be on-site tomorrow morning. We estimate completion by end of day.',
      timestamp: '2024-01-15T14:15:00Z',
      isAdmin: true,
    },
  ];

  const allMessages = [...mockMessages, ...reportMessages];

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!message.trim() || !user) return;

    addChatMessage({
      reportId,
      senderId: user.id,
      senderName: user.name,
      message: message.trim(),
      isAdmin: false,
      timestamp: new Date().toISOString(),
    });

    setMessage('');

    // Simulate admin response
    setTimeout(() => {
      addChatMessage({
        reportId,
        senderId: 'admin1',
        senderName: 'Municipal Officer',
        message: 'Thanks for your message. We will update you on the progress.',
        isAdmin: true,
        timestamp: new Date().toISOString(),
      });
    }, 2000);
  };

  if (!report) {
    return (
      <div className="bg-white/60 backdrop-blur-lg rounded-xl p-8 border border-gray-200 text-center">
        <p className="text-gray-600">Report not found</p>
      </div>
    );
  }

  return (
    <div className="bg-white/60 backdrop-blur-lg rounded-xl border border-gray-200 overflow-hidden">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-blue-800 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex-1">
            <h3 className="text-xl font-semibold">{report.title}</h3>
            <p className="text-blue-100 text-sm flex items-center gap-2 mt-1">
              <Clock className="h-4 w-4" />
              Created: {new Date(report.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="text-right">
            <div
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm ${
                report.status === 'resolved' 
                  ? 'bg-green-500/20 text-green-100' 
                  : 'bg-blue-500/20 text-blue-100'
              }`}
            >
              <CheckCircle className="h-4 w-4" />
              {report.status}
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="h-96 overflow-y-auto p-6 space-y-4">
        {allMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.isAdmin ? 'justify-start' : 'justify-end'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                msg.isAdmin
                  ? 'bg-gray-200 text-gray-900'
                  : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
              }`}
            >
              <p className="text-sm font-medium mb-1">{msg.senderName}</p>
              <p>{msg.message}</p>
              <p
                className={`text-xs mt-2 ${
                  msg.isAdmin ? 'text-gray-500' : 'text-blue-100'
                }`}
              >
                {new Date(msg.timestamp).toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}

        {allMessages.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No messages yet. Start the conversation!</p>
          </div>
        )}
      </div>

      {/* Message Input */}
      <form onSubmit={handleSendMessage} className="border-t border-gray-200 p-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={!message.trim()}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <Send className="h-4 w-4" />
            Send
          </button>
        </div>
      </form>
    </div>
  );
}

export default ReportChat;
