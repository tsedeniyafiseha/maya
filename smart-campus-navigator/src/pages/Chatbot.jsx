import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  Bot, 
  User, 
  MapPin, 
  Calendar, 
  Phone, 
  Clock, 
  Building,
  Search,
  Info,
  MessageCircle,
  Lightbulb,
  Star
} from 'lucide-react';

const quickQuestions = [
  {
    id: 1,
    text: "Where is the registrar's office?",
    category: "location",
    icon: MapPin
  },
  {
    id: 2,
    text: "What are the library hours?",
    category: "hours",
    icon: Clock
  },
  {
    id: 3,
    text: "When is the next exam period?",
    category: "academics",
    icon: Calendar
  },
  {
    id: 4,
    text: "How do I contact campus security?",
    category: "emergency",
    icon: Phone
  },
  {
    id: 5,
    text: "Where can I find parking?",
    category: "services",
    icon: Building
  },
  {
    id: 6,
    text: "What dining options are available?",
    category: "dining",
    icon: Search
  }
];

const botResponses = {
  "where is the registrar's office": {
    text: "The Registrar's Office is located in the Administration Building, Room 102 on the first floor. It's open Monday-Friday from 8:00 AM to 5:00 PM. You can also reach them at (555) 123-4567 or registrar@university.edu.",
    suggestions: ["Show me directions", "What services do they offer?", "Contact information"]
  },
  "what are the library hours": {
    text: "The Main Library hours are:\n• Monday-Thursday: 7:00 AM - 11:00 PM\n• Friday: 7:00 AM - 8:00 PM\n• Saturday: 9:00 AM - 6:00 PM\n• Sunday: 12:00 PM - 11:00 PM\n\nDuring finals week, the library extends its hours to 24/7.",
    suggestions: ["Library locations", "Study room booking", "Computer lab access"]
  },
  "when is the next exam period": {
    text: "The next exam period is scheduled for December 10-17, 2024. Final exam schedules are typically posted 4 weeks before the exam period. You can check your specific exam schedule on the student portal.",
    suggestions: ["Study resources", "Exam policies", "Academic calendar"]
  },
  "how do i contact campus security": {
    text: "Campus Security is available 24/7:\n• Emergency: Dial 911 or press any emergency button on campus\n• Non-emergency: (555) 987-6543\n• Text alerts: Text SAFE to 67283\n• Main office: Security Building near the main entrance",
    suggestions: ["Emergency procedures", "Report incident", "Campus safety tips"]
  },
  "where can i find parking": {
    text: "There are several parking areas on campus:\n• Parking Lot A: Near the main entrance (visitor parking)\n• Parking Lot B: Behind the Engineering Building (student parking)\n• Parking Lot C: Next to the dormitories (resident parking)\n• Street parking: Available on Campus Drive (2-hour limit)\n\nParking permits are required Monday-Friday 7 AM - 6 PM.",
    suggestions: ["Get parking permit", "Parking rates", "Alternative transportation"]
  },
  "what dining options are available": {
    text: "Campus dining options include:\n• Main Cafeteria: Full meal plans, open 7 AM - 9 PM\n• Student Center Food Court: Various vendors, 10 AM - 8 PM\n• Library Café: Coffee and light snacks, 7 AM - 10 PM\n• Engineering Building Vending: 24/7 snacks and drinks\n\nMeal plans are available for purchase at the dining services office.",
    suggestions: ["Meal plan options", "Dietary restrictions", "Dining locations map"]
  }
};

export default function Chatbot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: "Hi! I'm your Smart Campus Assistant. I can help you find information about campus locations, services, hours, and more. What would you like to know?",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    // Find matching response
    for (const [key, response] of Object.entries(botResponses)) {
      if (message.includes(key) || key.includes(message.split(' ').slice(0, 3).join(' '))) {
        return response;
      }
    }

    // Default responses for common patterns
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return {
        text: "Hello! How can I help you today? I can provide information about campus locations, services, hours, and more.",
        suggestions: ["Campus map", "Library hours", "Dining options"]
      };
    }

    if (message.includes('thank')) {
      return {
        text: "You're welcome! Is there anything else I can help you with?",
        suggestions: ["Campus map", "More questions", "Contact support"]
      };
    }

    if (message.includes('help')) {
      return {
        text: "I can help you with:\n• Campus locations and directions\n• Building hours and services\n• Academic calendar and deadlines\n• Contact information\n• Dining and parking options\n• Emergency procedures\n\nJust ask me a question!",
        suggestions: ["Where is...", "What are the hours for...", "How do I contact..."]
      };
    }

    // Default response
    return {
      text: "I'm not sure about that specific question, but I can help you with campus locations, hours, contact information, and general campus services. Could you try rephrasing your question or ask about something specific?",
      suggestions: ["Campus map", "Directory", "Popular questions"]
    };
  };

  const sendMessage = async (text = inputMessage) => {
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: text.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot thinking time
    setTimeout(() => {
      const botResponse = getBotResponse(text);
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        text: botResponse.text,
        suggestions: botResponse.suggestions,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const handleQuickQuestion = (question) => {
    sendMessage(question);
  };

  const handleSuggestion = (suggestion) => {
    sendMessage(suggestion);
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 text-center"
        >
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center">
              <Bot className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2">Campus Assistant</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Ask me anything about campus locations, services, and information
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Quick Questions Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-4 rounded-xl"
            >
              <h3 className="font-semibold mb-4 flex items-center">
                <Lightbulb className="w-4 h-4 mr-2 text-yellow-500" />
                Quick Questions
              </h3>
              <div className="space-y-2">
                {quickQuestions.map((question) => (
                  <button
                    key={question.id}
                    onClick={() => handleQuickQuestion(question.text)}
                    className="w-full text-left p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-start space-x-2">
                      <question.icon className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{question.text}</span>
                    </div>
                  </button>
                ))}
              </div>
              
              <div className="mt-6 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                <h4 className="font-semibold text-primary-800 dark:text-primary-200 mb-2 flex items-center">
                  <Info className="w-4 h-4 mr-1" />
                  Tips
                </h4>
                <ul className="text-xs text-primary-700 dark:text-primary-300 space-y-1">
                  <li>• Be specific with your questions</li>
                  <li>• Try asking "Where is..." for locations</li>
                  <li>• Ask about hours, contacts, or services</li>
                  <li>• Use quick questions for common queries</li>
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Chat Interface */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card rounded-xl overflow-hidden flex flex-col h-[600px]"
            >
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                <AnimatePresence>
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex items-start space-x-2 max-w-xs lg:max-w-md ${
                        message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                      }`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          message.type === 'user' 
                            ? 'bg-primary-500' 
                            : 'gradient-bg'
                        }`}>
                          {message.type === 'user' ? (
                            <User className="w-4 h-4 text-white" />
                          ) : (
                            <Bot className="w-4 h-4 text-white" />
                          )}
                        </div>
                        
                        <div className={`p-3 rounded-lg ${
                          message.type === 'user'
                            ? 'bg-primary-500 text-white'
                            : 'bg-gray-100 dark:bg-gray-800'
                        }`}>
                          <p className="text-sm whitespace-pre-line">{message.text}</p>
                          <p className={`text-xs mt-1 ${
                            message.type === 'user' 
                              ? 'text-primary-100' 
                              : 'text-gray-500 dark:text-gray-400'
                          }`}>
                            {message.timestamp.toLocaleTimeString([], { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Suggestions */}
                {messages.length > 0 && messages[messages.length - 1].suggestions && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="flex flex-wrap gap-2 ml-10">
                      {messages[messages.length - 1].suggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => handleSuggestion(suggestion)}
                          className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-xs hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Typing Indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-start space-x-2">
                      <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Form */}
              <div className="border-t border-gray-200 dark:border-gray-700 p-4">
                <form onSubmit={handleSubmit} className="flex space-x-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Ask me anything about campus..."
                    className="flex-1 p-3 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    disabled={isTyping}
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    disabled={!inputMessage.trim() || isTyping}
                    className="px-4 py-3 gradient-bg text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-lg"
                  >
                    <Send className="w-4 h-4" />
                  </motion.button>
                </form>
              </div>
            </motion.div>

            {/* Rating Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-4 glass-card p-4 rounded-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <MessageCircle className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    How helpful was this conversation?
                  </span>
                </div>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      className="text-gray-300 hover:text-yellow-400 transition-colors"
                    >
                      <Star className="w-4 h-4" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}