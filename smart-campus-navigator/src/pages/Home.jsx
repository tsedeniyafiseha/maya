import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Search, 
  Map, 
  Calendar, 
  Users, 
  BookOpen, 
  Coffee, 
  Wifi, 
  Phone,
  Clock,
  MapPin,
  Bell,
  ChevronRight
} from 'lucide-react';

const quickLinks = [
  {
    title: 'Campus Map',
    description: 'Navigate around campus',
    icon: Map,
    path: '/map',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Lost & Found',
    description: 'Find or report items',
    icon: Search,
    path: '/lost-found',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Events',
    description: 'Upcoming campus events',
    icon: Calendar,
    path: '/events',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    title: 'Directory',
    description: 'Staff and departments',
    icon: Users,
    path: '/directory',
    gradient: 'from-orange-500 to-red-500'
  }
];

const todaySchedule = [
  {
    time: '9:00 AM',
    title: 'Computer Science Lecture',
    location: 'Room 101, Engineering Building',
    type: 'class'
  },
  {
    time: '11:30 AM',
    title: 'Student Council Meeting',
    location: 'Student Center, Room 205',
    type: 'event'
  },
  {
    time: '2:00 PM',
    title: 'Library Workshop',
    location: 'Main Library, Conference Room',
    type: 'workshop'
  },
  {
    time: '4:30 PM',
    title: 'Basketball Practice',
    location: 'Sports Complex',
    type: 'sports'
  }
];

const campusServices = [
  { name: 'Library', icon: BookOpen, status: 'Open until 10 PM' },
  { name: 'Cafeteria', icon: Coffee, status: 'Lunch: 12-2 PM' },
  { name: 'IT Help Desk', icon: Wifi, status: 'Available 24/7' },
  { name: 'Campus Security', icon: Phone, status: 'Emergency: x911' }
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    // Implement search functionality
    console.log('Searching for:', searchQuery);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 gradient-bg opacity-10"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 bg-clip-text text-transparent">
                Smart Campus
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Your intelligent campus companion for navigation, events, and everything you need as a student.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSearch}
            className="max-w-2xl mx-auto mb-12"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for buildings, events, people, or services..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl glass-card shadow-lg text-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 btn-primary px-6 py-2 text-sm"
              >
                Search
              </button>
            </div>
          </motion.form>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold text-center mb-12"
          >
            Quick Access
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((link, index) => (
              <motion.div
                key={link.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={link.path}>
                  <div className="glass-card rounded-2xl p-6 floating-card group">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${link.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                      <link.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-600 transition-colors">
                      {link.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {link.description}
                    </p>
                    <div className="flex items-center text-primary-600 group-hover:translate-x-2 transition-transform duration-200">
                      <span className="text-sm font-medium">Get Started</span>
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Today's Schedule & Campus Services */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-100 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Today's Schedule */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass-card rounded-2xl p-8"
          >
            <div className="flex items-center mb-6">
              <Clock className="w-6 h-6 text-primary-600 mr-3" />
              <h3 className="text-2xl font-bold">Today's Schedule</h3>
            </div>
            <div className="space-y-4">
              {todaySchedule.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex-shrink-0 w-16 text-center">
                    <span className="text-sm font-semibold text-primary-600">
                      {item.time}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                      {item.title}
                    </h4>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mt-1">
                      <MapPin className="w-4 h-4 mr-1" />
                      {item.location}
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.type === 'class' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                    item.type === 'event' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                    item.type === 'workshop' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' :
                    'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
                  }`}>
                    {item.type}
                  </span>
                </motion.div>
              ))}
            </div>
            <Link to="/events" className="block mt-6">
              <button className="w-full btn-secondary text-center">
                View Full Schedule
              </button>
            </Link>
          </motion.div>

          {/* Campus Services */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass-card rounded-2xl p-8"
          >
            <div className="flex items-center mb-6">
              <Bell className="w-6 h-6 text-primary-600 mr-3" />
              <h3 className="text-2xl font-bold">Campus Services</h3>
            </div>
            <div className="space-y-4">
              {campusServices.map((service, index) => (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                      <service.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-semibold">{service.name}</span>
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {service.status}
                  </span>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
              <p className="text-sm text-primary-800 dark:text-primary-200">
                <strong>Emergency Contact:</strong> Call campus security at extension 911 or use the emergency buttons located throughout campus.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}