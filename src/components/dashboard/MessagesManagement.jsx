import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  MailOpen, 
  Trash2, 
  Reply,
  Search,
  Filter,
  Clock,
  User
} from 'lucide-react';
import Button from '../ui/Button';

const MessagesManagement = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: 'أحمد محمد',
      email: 'ahmed@example.com',
      subject: 'استفسار عن فيلا في الزمالك',
      message: 'مرحباً، أريد معرفة المزيد عن الفيلا المعروضة في الزمالك بسعر 15 مليون جنيه.',
      date: '2024-10-28',
      time: '14:30',
      read: false,
      property: 'Luxury Villa in Downtown'
    },
    {
      id: 2,
      from: 'Sarah Johnson',
      email: 'sarah@example.com',
      subject: 'Property Viewing Request',
      message: 'Hi, I would like to schedule a viewing for the penthouse suite. When would be a good time?',
      date: '2024-10-28',
      time: '12:15',
      read: true,
      property: 'Penthouse Suite'
    },
    {
      id: 3,
      from: 'محمد علي',
      email: 'mohamed@example.com',
      subject: 'طلب معاينة شقة',
      message: 'السلام عليكم، أود معاينة الشقة في مدينة نصر. هل يمكن ترتيب موعد؟',
      date: '2024-10-27',
      time: '16:45',
      read: false,
      property: 'Modern Apartment'
    }
  ]);

  const [selectedMessage, setSelectedMessage] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  // Filter messages
  const filteredMessages = messages.filter(message => {
    const matchesSearch = message.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !filterStatus || 
                         (filterStatus === 'unread' && !message.read) ||
                         (filterStatus === 'read' && message.read);
    return matchesSearch && matchesStatus;
  });

  // Mark message as read
  const markAsRead = (id) => {
    setMessages(prev => 
      prev.map(msg => msg.id === id ? { ...msg, read: true } : msg)
    );
  };

  // Delete message
  const deleteMessage = (id) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      setMessages(prev => prev.filter(msg => msg.id !== id));
      if (selectedMessage && selectedMessage.id === id) {
        setSelectedMessage(null);
      }
    }
  };

  // Select message
  const selectMessage = (message) => {
    setSelectedMessage(message);
    if (!message.read) {
      markAsRead(message.id);
    }
  };

  const unreadCount = messages.filter(msg => !msg.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Messages</h1>
          <p className="text-gray-600">
            Manage customer inquiries and communications
            {unreadCount > 0 && (
              <span className="ml-2 px-2 py-1 bg-red-100 text-red-800 text-sm rounded-full">
                {unreadCount} unread
              </span>
            )}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-1 space-y-4">
          {/* Search and Filter */}
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <input
                  type="text"
                  placeholder="Search messages..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none"
                >
                  <option value="">All Messages</option>
                  <option value="unread">Unread</option>
                  <option value="read">Read</option>
                </select>
              </div>
            </div>
          </div>

          {/* Messages List */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 max-h-96 overflow-y-auto">
            {filteredMessages.map((message) => (
              <div
                key={message.id}
                onClick={() => selectMessage(message)}
                className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedMessage?.id === message.id ? 'bg-primary-50 border-primary-200' : ''
                } ${!message.read ? 'bg-blue-50' : ''}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center">
                    {message.read ? (
                      <MailOpen size={16} className="text-gray-400 mr-2" />
                    ) : (
                      <Mail size={16} className="text-blue-600 mr-2" />
                    )}
                    <span className={`text-sm font-medium ${!message.read ? 'text-navy-900' : 'text-gray-700'}`}>
                      {message.from}
                    </span>
                  </div>
                  <div className="flex items-center text-xs text-gray-500">
                    <Clock size={12} className="mr-1" />
                    {message.time}
                  </div>
                </div>
                
                <h4 className={`text-sm mb-1 ${!message.read ? 'font-semibold text-navy-900' : 'text-gray-800'}`}>
                  {message.subject}
                </h4>
                
                <p className="text-xs text-gray-600 truncate">
                  {message.message}
                </p>
                
                {message.property && (
                  <div className="mt-2">
                    <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      {message.property}
                    </span>
                  </div>
                )}
              </div>
            ))}
            
            {filteredMessages.length === 0 && (
              <div className="p-8 text-center text-gray-500">
                <Mail size={48} className="mx-auto mb-4 text-gray-300" />
                <p>No messages found</p>
              </div>
            )}
          </div>
        </div>

        {/* Message Details */}
        <div className="lg:col-span-2">
          {selectedMessage ? (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              {/* Message Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-xl font-semibold text-navy-900 mb-2">
                      {selectedMessage.subject}
                    </h2>
                    <div className="flex items-center text-sm text-gray-600 space-x-4">
                      <div className="flex items-center">
                        <User size={16} className="mr-2" />
                        {selectedMessage.from}
                      </div>
                      <div className="flex items-center">
                        <Mail size={16} className="mr-2" />
                        {selectedMessage.email}
                      </div>
                      <div className="flex items-center">
                        <Clock size={16} className="mr-2" />
                        {selectedMessage.date} at {selectedMessage.time}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex items-center"
                    >
                      <Reply size={16} className="mr-2" />
                      Reply
                    </Button>
                    <button
                      onClick={() => deleteMessage(selectedMessage.id)}
                      className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                
                {selectedMessage.property && (
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <span className="text-sm text-gray-600">Related Property: </span>
                    <span className="text-sm font-medium text-navy-900">
                      {selectedMessage.property}
                    </span>
                  </div>
                )}
              </div>

              {/* Message Content */}
              <div className="p-6">
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {selectedMessage.message}
                  </p>
                </div>
              </div>

              {/* Reply Section */}
              <div className="p-6 border-t border-gray-200 bg-gray-50">
                <h3 className="text-lg font-semibold text-navy-900 mb-4">Reply</h3>
                <div className="space-y-4">
                  <textarea
                    rows={4}
                    placeholder="Type your reply..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                  />
                  <div className="flex justify-end">
                    <Button className="flex items-center">
                      <Reply size={16} className="mr-2" />
                      Send Reply
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
              <Mail size={64} className="mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Select a message
              </h3>
              <p className="text-gray-600">
                Choose a message from the list to view its details and reply
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessagesManagement;