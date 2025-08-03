import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Filter,
  Search,
  Plus,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Music,
  Trophy,
  Briefcase,
  Heart,
  Zap,
  Star,
  Eye
} from 'lucide-react';

const eventCategories = [
  { id: 'academic', label: 'Academic', icon: BookOpen, color: 'bg-blue-500' },
  { id: 'social', label: 'Social', icon: Users, color: 'bg-green-500' },
  { id: 'sports', label: 'Sports', icon: Trophy, color: 'bg-orange-500' },
  { id: 'cultural', label: 'Cultural', icon: Music, color: 'bg-purple-500' },
  { id: 'career', label: 'Career', icon: Briefcase, color: 'bg-red-500' },
  { id: 'wellness', label: 'Wellness', icon: Heart, color: 'bg-pink-500' },
  { id: 'workshop', label: 'Workshop', icon: Zap, color: 'bg-yellow-500' }
];

const sampleEvents = [
  {
    id: 1,
    title: 'Computer Science Seminar: AI in Healthcare',
    category: 'academic',
    date: '2024-01-20',
    time: '2:00 PM',
    duration: '2 hours',
    location: 'Engineering Building, Room 101',
    description: 'Join us for an exciting seminar on the applications of artificial intelligence in healthcare.',
    organizer: 'CS Department',
    attendees: 45,
    maxAttendees: 100,
    tags: ['AI', 'Healthcare', 'Technology'],
    isRegistered: false,
    featured: true
  },
  {
    id: 2,
    title: 'Spring Fest 2024 - Music Concert',
    category: 'cultural',
    date: '2024-01-22',
    time: '7:00 PM',
    duration: '3 hours',
    location: 'Campus Quad',
    description: 'Annual spring festival featuring live music performances by local and student bands.',
    organizer: 'Student Activities',
    attendees: 250,
    maxAttendees: 500,
    tags: ['Music', 'Festival', 'Entertainment'],
    isRegistered: true,
    featured: true
  },
  {
    id: 3,
    title: 'Basketball Championship Finals',
    category: 'sports',
    date: '2024-01-25',
    time: '6:00 PM',
    duration: '2 hours',
    location: 'Sports Complex - Main Court',
    description: 'Cheer for our team in the championship finals! Free pizza for all attendees.',
    organizer: 'Athletics Department',
    attendees: 180,
    maxAttendees: 300,
    tags: ['Basketball', 'Championship', 'Sports'],
    isRegistered: false,
    featured: false
  },
  {
    id: 4,
    title: 'Career Fair 2024',
    category: 'career',
    date: '2024-01-28',
    time: '10:00 AM',
    duration: '6 hours',
    location: 'Student Center - Main Hall',
    description: 'Meet with top employers and explore career opportunities. Bring your resume!',
    organizer: 'Career Services',
    attendees: 320,
    maxAttendees: 500,
    tags: ['Career', 'Networking', 'Jobs'],
    isRegistered: true,
    featured: true
  },
  {
    id: 5,
    title: 'Mindfulness and Meditation Workshop',
    category: 'wellness',
    date: '2024-01-30',
    time: '4:00 PM',
    duration: '1.5 hours',
    location: 'Library - Quiet Study Room',
    description: 'Learn mindfulness techniques to manage stress and improve focus during exams.',
    organizer: 'Wellness Center',
    attendees: 25,
    maxAttendees: 30,
    tags: ['Wellness', 'Meditation', 'Mental Health'],
    isRegistered: false,
    featured: false
  },
  {
    id: 6,
    title: 'Web Development Bootcamp',
    category: 'workshop',
    date: '2024-02-02',
    time: '1:00 PM',
    duration: '4 hours',
    location: 'Engineering Building, Computer Lab',
    description: 'Hands-on workshop covering modern web development with React and Node.js.',
    organizer: 'Tech Club',
    attendees: 35,
    maxAttendees: 40,
    tags: ['Programming', 'Web Dev', 'Technology'],
    isRegistered: false,
    featured: false
  }
];

const scheduleItems = [
  {
    id: 1,
    type: 'class',
    title: 'Data Structures',
    time: '9:00 AM',
    location: 'Room 205',
    instructor: 'Dr. Smith',
    days: ['Mon', 'Wed', 'Fri']
  },
  {
    id: 2,
    type: 'class',
    title: 'Digital Marketing',
    time: '11:00 AM',
    location: 'Room 301',
    instructor: 'Prof. Johnson',
    days: ['Tue', 'Thu']
  },
  {
    id: 3,
    type: 'exam',
    title: 'Calculus II Final',
    time: '2:00 PM',
    location: 'Main Hall',
    date: '2024-02-15',
    duration: '3 hours'
  },
  {
    id: 4,
    type: 'assignment',
    title: 'Research Paper Due',
    time: '11:59 PM',
    course: 'Psychology 101',
    date: '2024-02-10'
  }
];

export default function Events() {
  const [activeTab, setActiveTab] = useState('events');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('list'); // list or calendar
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date());

  const filteredEvents = sampleEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = !selectedCategory || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredEvents = filteredEvents.filter(event => event.featured);

  const getCategoryIcon = (categoryId) => {
    const category = eventCategories.find(c => c.id === categoryId);
    return category ? category.icon : Calendar;
  };

  const getCategoryColor = (categoryId) => {
    const category = eventCategories.find(c => c.id === categoryId);
    return category ? category.color : 'bg-gray-500';
  };

  const handleRegister = (eventId) => {
    // Handle event registration
    console.log('Registering for event:', eventId);
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Events & Schedule</h1>
              <p className="text-gray-600 dark:text-gray-400">
                Discover campus events and manage your academic schedule
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 sm:mt-0 btn-primary flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Create Event</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6"
        >
          <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
            {[
              { id: 'events', label: 'Campus Events' },
              { id: 'schedule', label: 'My Schedule' },
              { id: 'calendar', label: 'Calendar View' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2 px-4 rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-gray-700 text-primary-600 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {activeTab === 'events' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Search */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card p-4 rounded-xl"
              >
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search events..."
                    className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </motion.div>

              {/* Category Filter */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-card p-4 rounded-xl"
              >
                <h3 className="font-semibold mb-3">Categories</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory('')}
                    className={`w-full text-left p-2 rounded-lg transition-colors ${
                      selectedCategory === ''
                        ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    All Categories
                  </button>
                  {eventCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center space-x-2 p-2 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                      <category.icon className="w-4 h-4" />
                      <span className="text-sm">{category.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-4 rounded-xl"
              >
                <h3 className="font-semibold mb-3">This Week</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Events</span>
                    <span className="font-semibold">12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Registered</span>
                    <span className="font-semibold text-primary-600">4</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Featured</span>
                    <span className="font-semibold text-yellow-600">3</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Events List */}
            <div className="lg:col-span-3">
              {/* Featured Events */}
              {featuredEvents.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-8"
                >
                  <h2 className="text-xl font-bold mb-4 flex items-center">
                    <Star className="w-5 h-5 text-yellow-500 mr-2" />
                    Featured Events
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {featuredEvents.slice(0, 2).map((event) => {
                      const CategoryIcon = getCategoryIcon(event.category);
                      return (
                        <div
                          key={event.id}
                          className="glass-card rounded-xl p-6 floating-card cursor-pointer"
                          onClick={() => setSelectedEvent(event)}
                        >
                          <div className="flex items-start space-x-4">
                            <div className={`w-12 h-12 rounded-xl ${getCategoryColor(event.category)} flex items-center justify-center`}>
                              <CategoryIcon className="w-6 h-6 text-white" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold mb-2">{event.title}</h3>
                              <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                                <div className="flex items-center">
                                  <Calendar className="w-4 h-4 mr-1" />
                                  {event.date}
                                </div>
                                <div className="flex items-center">
                                  <Clock className="w-4 h-4 mr-1" />
                                  {event.time}
                                </div>
                              </div>
                              <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">
                                {event.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* All Events */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-xl font-bold mb-4">All Events</h2>
                <div className="space-y-4">
                  {filteredEvents.map((event, index) => {
                    const CategoryIcon = getCategoryIcon(event.category);
                    return (
                      <motion.div
                        key={event.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-card rounded-xl p-6 floating-card cursor-pointer"
                        onClick={() => setSelectedEvent(event)}
                      >
                        <div className="flex items-start space-x-4">
                          <div className={`w-12 h-12 rounded-xl ${getCategoryColor(event.category)} flex items-center justify-center`}>
                            <CategoryIcon className="w-6 h-6 text-white" />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="text-lg font-semibold mb-1">{event.title}</h3>
                                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                                  <div className="flex items-center">
                                    <Calendar className="w-4 h-4 mr-1" />
                                    {event.date}
                                  </div>
                                  <div className="flex items-center">
                                    <Clock className="w-4 h-4 mr-1" />
                                    {event.time}
                                  </div>
                                  <div className="flex items-center">
                                    <MapPin className="w-4 h-4 mr-1" />
                                    {event.location}
                                  </div>
                                </div>
                              </div>
                              
                              <div className="flex items-center space-x-2">
                                {event.featured && (
                                  <Star className="w-4 h-4 text-yellow-500" />
                                )}
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleRegister(event.id);
                                  }}
                                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    event.isRegistered
                                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                      : 'bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200 hover:bg-primary-200'
                                  }`}
                                >
                                  {event.isRegistered ? 'Registered' : 'Register'}
                                </button>
                              </div>
                            </div>
                            
                            <p className="text-gray-700 dark:text-gray-300 mb-3">
                              {event.description}
                            </p>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                                <div className="flex items-center">
                                  <Users className="w-4 h-4 mr-1" />
                                  {event.attendees}/{event.maxAttendees}
                                </div>
                                <span>by {event.organizer}</span>
                              </div>
                              
                              <div className="flex flex-wrap gap-1">
                                {event.tags.slice(0, 3).map((tag, tagIndex) => (
                                  <span
                                    key={tagIndex}
                                    className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-full"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {activeTab === 'schedule' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {/* Classes */}
            <div className="glass-card p-6 rounded-xl">
              <h2 className="text-xl font-bold mb-4">Class Schedule</h2>
              <div className="space-y-3">
                {scheduleItems.filter(item => item.type === 'class').map((item) => (
                  <div key={item.id} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{item.title}</h3>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{item.time}</span>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      <p>{item.instructor} • {item.location}</p>
                      <p>{item.days.join(', ')}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Exams & Assignments */}
            <div className="glass-card p-6 rounded-xl">
              <h2 className="text-xl font-bold mb-4">Upcoming Deadlines</h2>
              <div className="space-y-3">
                {scheduleItems.filter(item => item.type !== 'class').map((item) => (
                  <div key={item.id} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{item.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.type === 'exam' 
                          ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                          : 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
                      }`}>
                        {item.type}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      <p>{item.date} at {item.time}</p>
                      {item.location && <p>{item.location}</p>}
                      {item.course && <p>{item.course}</p>}
                      {item.duration && <p>Duration: {item.duration}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'calendar' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card p-6 rounded-xl"
          >
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400 mb-2">
                Calendar View
              </h3>
              <p className="text-gray-500 dark:text-gray-500">
                Calendar integration coming soon!
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}