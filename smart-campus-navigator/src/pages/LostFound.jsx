import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  User,
  Phone,
  Mail,
  Package,
  Smartphone,
  Key,
  BookOpen,
  Headphones,
  Shirt,
  Backpack,
  Watch,
  Camera,
  X,
  Eye,
  MessageCircle,
  CheckCircle,
  Clock
} from 'lucide-react';

const categories = [
  { id: 'electronics', label: 'Electronics', icon: Smartphone, color: 'text-blue-500' },
  { id: 'keys', label: 'Keys', icon: Key, color: 'text-yellow-500' },
  { id: 'books', label: 'Books', icon: BookOpen, color: 'text-purple-500' },
  { id: 'accessories', label: 'Accessories', icon: Headphones, color: 'text-green-500' },
  { id: 'clothing', label: 'Clothing', icon: Shirt, color: 'text-pink-500' },
  { id: 'bags', label: 'Bags', icon: Backpack, color: 'text-orange-500' },
  { id: 'jewelry', label: 'Jewelry', icon: Watch, color: 'text-red-500' },
  { id: 'other', label: 'Other', icon: Package, color: 'text-gray-500' }
];

const sampleItems = [
  {
    id: 1,
    type: 'lost',
    title: 'iPhone 13 Pro - Blue',
    category: 'electronics',
    description: 'Lost my blue iPhone 13 Pro near the library. Has a clear case with stickers.',
    location: 'Main Library',
    date: '2024-01-15',
    time: '2:30 PM',
    contact: 'john.doe@university.edu',
    phone: '(555) 123-4567',
    status: 'active',
    image: null
  },
  {
    id: 2,
    type: 'found',
    title: 'Set of Dorm Keys',
    category: 'keys',
    description: 'Found a set of keys with a blue lanyard near the student center.',
    location: 'Student Center',
    date: '2024-01-14',
    time: '11:45 AM',
    contact: 'jane.smith@university.edu',
    phone: '(555) 987-6543',
    status: 'active',
    image: null
  },
  {
    id: 3,
    type: 'lost',
    title: 'MacBook Pro 16"',
    category: 'electronics',
    description: 'Silver MacBook Pro with university stickers. Left in Engineering Building room 205.',
    location: 'Engineering Building',
    date: '2024-01-13',
    time: '4:15 PM',
    contact: 'mike.wilson@university.edu',
    phone: '(555) 456-7890',
    status: 'resolved',
    image: null
  },
  {
    id: 4,
    type: 'found',
    title: 'Black Backpack',
    category: 'bags',
    description: 'Found a black Nike backpack in the cafeteria. Contains some textbooks.',
    location: 'Main Cafeteria',
    date: '2024-01-12',
    time: '1:20 PM',
    contact: 'sarah.johnson@university.edu',
    phone: '(555) 234-5678',
    status: 'active',
    image: null
  }
];

export default function LostFound() {
  const [activeTab, setActiveTab] = useState('browse');
  const [items, setItems] = useState(sampleItems);
  const [filteredItems, setFilteredItems] = useState(sampleItems);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Form state
  const [reportForm, setReportForm] = useState({
    type: 'lost',
    title: '',
    category: '',
    description: '',
    location: '',
    date: '',
    time: '',
    contact: '',
    phone: ''
  });

  // Filter items based on search and filters
  const filterItems = () => {
    let filtered = items.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || item.category === selectedCategory;
      const matchesType = !selectedType || item.type === selectedType;
      return matchesSearch && matchesCategory && matchesType;
    });
    setFilteredItems(filtered);
  };

  // Update filters
  useState(() => {
    filterItems();
  }, [searchQuery, selectedCategory, selectedType, items]);

  const handleReportSubmit = (e) => {
    e.preventDefault();
    const newItem = {
      id: Date.now(),
      ...reportForm,
      status: 'active',
      image: null
    };
    setItems([newItem, ...items]);
    setReportForm({
      type: 'lost',
      title: '',
      category: '',
      description: '',
      location: '',
      date: '',
      time: '',
      contact: '',
      phone: ''
    });
    setShowReportModal(false);
  };

  const getCategoryIcon = (categoryId) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.icon : Package;
  };

  const getCategoryColor = (categoryId) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.color : 'text-gray-500';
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
              <h1 className="text-3xl font-bold mb-2">Lost & Found</h1>
              <p className="text-gray-600 dark:text-gray-400">
                Report lost items or help others find their belongings
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowReportModal(true)}
              className="mt-4 sm:mt-0 btn-primary flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Report Item</span>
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
              { id: 'browse', label: 'Browse Items' },
              { id: 'statistics', label: 'Statistics' }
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

        {activeTab === 'browse' && (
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
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      filterItems();
                    }}
                    placeholder="Search items..."
                    className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </motion.div>

              {/* Type Filter */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-card p-4 rounded-xl"
              >
                <h3 className="font-semibold mb-3">Item Type</h3>
                <div className="space-y-2">
                  {[
                    { id: '', label: 'All Items' },
                    { id: 'lost', label: 'Lost Items' },
                    { id: 'found', label: 'Found Items' }
                  ].map((type) => (
                    <button
                      key={type.id}
                      onClick={() => {
                        setSelectedType(type.id);
                        filterItems();
                      }}
                      className={`w-full text-left p-2 rounded-lg transition-colors ${
                        selectedType === type.id
                          ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Category Filter */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-4 rounded-xl"
              >
                <h3 className="font-semibold mb-3">Category</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      setSelectedCategory('');
                      filterItems();
                    }}
                    className={`w-full text-left p-2 rounded-lg transition-colors ${
                      selectedCategory === ''
                        ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    All Categories
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {
                        setSelectedCategory(category.id);
                        filterItems();
                      }}
                      className={`w-full flex items-center space-x-2 p-2 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <category.icon className={`w-4 h-4 ${category.color}`} />
                      <span className="text-sm">{category.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Items List */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                {filteredItems.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400 mb-2">
                      No items found
                    </h3>
                    <p className="text-gray-500 dark:text-gray-500">
                      Try adjusting your search or filters
                    </p>
                  </div>
                ) : (
                  filteredItems.map((item, index) => {
                    const CategoryIcon = getCategoryIcon(item.category);
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-card rounded-xl p-6 floating-card"
                      >
                        <div className="flex items-start space-x-4">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${
                            item.type === 'lost' ? 'from-red-500 to-pink-500' : 'from-green-500 to-emerald-500'
                          } flex items-center justify-center`}>
                            <CategoryIcon className="w-6 h-6 text-white" />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    item.type === 'lost' 
                                      ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                      : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                  }`}>
                                    {item.type === 'lost' ? 'Lost' : 'Found'}
                                  </span>
                                  <div className="flex items-center">
                                    <MapPin className="w-4 h-4 mr-1" />
                                    {item.location}
                                  </div>
                                  <div className="flex items-center">
                                    <Calendar className="w-4 h-4 mr-1" />
                                    {item.date} at {item.time}
                                  </div>
                                </div>
                              </div>
                              
                              <div className="flex items-center space-x-2">
                                {item.status === 'resolved' && (
                                  <span className="flex items-center text-sm text-green-600 dark:text-green-400">
                                    <CheckCircle className="w-4 h-4 mr-1" />
                                    Resolved
                                  </span>
                                )}
                                <button
                                  onClick={() => setSelectedItem(item)}
                                  className="btn-secondary text-sm px-4 py-2"
                                >
                                  View Details
                                </button>
                              </div>
                            </div>
                            
                            <p className="text-gray-700 dark:text-gray-300 mb-3">
                              {item.description}
                            </p>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                                <div className="flex items-center">
                                  <Mail className="w-4 h-4 mr-1" />
                                  {item.contact}
                                </div>
                                <div className="flex items-center">
                                  <Phone className="w-4 h-4 mr-1" />
                                  {item.phone}
                                </div>
                              </div>
                              
                              <button className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 text-sm font-medium">
                                <MessageCircle className="w-4 h-4" />
                                <span>Contact</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </motion.div>
            </div>
          </div>
        )}

        {activeTab === 'statistics' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <div className="glass-card p-6 rounded-xl text-center">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Search className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2">12</h3>
              <p className="text-gray-600 dark:text-gray-400">Lost Items</p>
            </div>
            
            <div className="glass-card p-6 rounded-xl text-center">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Eye className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2">8</h3>
              <p className="text-gray-600 dark:text-gray-400">Found Items</p>
            </div>
            
            <div className="glass-card p-6 rounded-xl text-center">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2">15</h3>
              <p className="text-gray-600 dark:text-gray-400">Resolved</p>
            </div>
            
            <div className="glass-card p-6 rounded-xl text-center">
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2">5</h3>
              <p className="text-gray-600 dark:text-gray-400">This Week</p>
            </div>
          </motion.div>
        )}

        {/* Report Item Modal */}
        <AnimatePresence>
          {showReportModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="glass-card rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Report Item</h2>
                  <button
                    onClick={() => setShowReportModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleReportSubmit} className="space-y-4">
                  {/* Type Selection */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Item Type</label>
                    <div className="grid grid-cols-2 gap-4">
                      {['lost', 'found'].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setReportForm({ ...reportForm, type })}
                          className={`p-4 rounded-lg border-2 transition-colors ${
                            reportForm.type === type
                              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className="text-center">
                            <div className={`w-8 h-8 rounded-lg mx-auto mb-2 ${
                              type === 'lost' 
                                ? 'bg-red-500' 
                                : 'bg-green-500'
                            } flex items-center justify-center`}>
                              {type === 'lost' ? (
                                <Search className="w-4 h-4 text-white" />
                              ) : (
                                <Eye className="w-4 h-4 text-white" />
                              )}
                            </div>
                            <span className="font-medium capitalize">{type}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Item Title</label>
                      <input
                        type="text"
                        required
                        value={reportForm.title}
                        onChange={(e) => setReportForm({ ...reportForm, title: e.target.value })}
                        className="w-full p-3 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="e.g., iPhone 13 Pro"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Category</label>
                      <select
                        required
                        value={reportForm.category}
                        onChange={(e) => setReportForm({ ...reportForm, category: e.target.value })}
                        className="w-full p-3 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="">Select category</option>
                        {categories.map((category) => (
                          <option key={category.id} value={category.id}>
                            {category.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <textarea
                      required
                      value={reportForm.description}
                      onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
                      className="w-full p-3 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      rows={3}
                      placeholder="Provide details about the item..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Location</label>
                      <input
                        type="text"
                        required
                        value={reportForm.location}
                        onChange={(e) => setReportForm({ ...reportForm, location: e.target.value })}
                        className="w-full p-3 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="e.g., Main Library"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Date</label>
                      <input
                        type="date"
                        required
                        value={reportForm.date}
                        onChange={(e) => setReportForm({ ...reportForm, date: e.target.value })}
                        className="w-full p-3 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Time</label>
                      <input
                        type="time"
                        required
                        value={reportForm.time}
                        onChange={(e) => setReportForm({ ...reportForm, time: e.target.value })}
                        className="w-full p-3 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <input
                        type="email"
                        required
                        value={reportForm.contact}
                        onChange={(e) => setReportForm({ ...reportForm, contact: e.target.value })}
                        className="w-full p-3 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="your.email@university.edu"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Phone (Optional)</label>
                      <input
                        type="tel"
                        value={reportForm.phone}
                        onChange={(e) => setReportForm({ ...reportForm, phone: e.target.value })}
                        className="w-full p-3 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <div className="flex space-x-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowReportModal(false)}
                      className="flex-1 btn-secondary"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 btn-primary"
                    >
                      Submit Report
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Item Details Modal */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="glass-card rounded-xl p-6 w-full max-w-lg"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Item Details</h2>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    {(() => {
                      const CategoryIcon = getCategoryIcon(selectedItem.category);
                      return (
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${
                          selectedItem.type === 'lost' ? 'from-red-500 to-pink-500' : 'from-green-500 to-emerald-500'
                        } flex items-center justify-center`}>
                          <CategoryIcon className="w-6 h-6 text-white" />
                        </div>
                      );
                    })()}
                    <div>
                      <h3 className="text-xl font-semibold">{selectedItem.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        selectedItem.type === 'lost' 
                          ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                          : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      }`}>
                        {selectedItem.type === 'lost' ? 'Lost' : 'Found'}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Description</h4>
                    <p className="text-gray-700 dark:text-gray-300">{selectedItem.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-1">Location</h4>
                      <p className="text-gray-600 dark:text-gray-400">{selectedItem.location}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Date & Time</h4>
                      <p className="text-gray-600 dark:text-gray-400">{selectedItem.date} at {selectedItem.time}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Contact Information</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-600 dark:text-gray-400">{selectedItem.contact}</span>
                      </div>
                      {selectedItem.phone && (
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-600 dark:text-gray-400">{selectedItem.phone}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-4 pt-4">
                    <button
                      onClick={() => setSelectedItem(null)}
                      className="flex-1 btn-secondary"
                    >
                      Close
                    </button>
                    <button className="flex-1 btn-primary flex items-center justify-center space-x-2">
                      <MessageCircle className="w-4 h-4" />
                      <span>Contact Owner</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}