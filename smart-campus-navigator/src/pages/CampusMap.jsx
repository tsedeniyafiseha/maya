import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Navigation, 
  MapPin, 
  Zap, 
  Building2, 
  GraduationCap,
  Coffee,
  BookOpen,
  Home,
  Car,
  Trees,
  Utensils,
  Users,
  X,
  Route
} from 'lucide-react';

const buildings = [
  {
    id: 1,
    name: 'Engineering Building',
    type: 'academic',
    x: 30,
    y: 25,
    icon: Building2,
    color: 'text-blue-500',
    description: 'Computer Science, Electrical Engineering',
    facilities: ['Classrooms', 'Labs', 'Faculty Offices', 'Study Areas']
  },
  {
    id: 2,
    name: 'Main Library',
    type: 'library',
    x: 50,
    y: 40,
    icon: BookOpen,
    color: 'text-purple-500',
    description: 'Central library with 5 floors',
    facilities: ['Books', 'Study Rooms', 'Computer Lab', 'Cafe']
  },
  {
    id: 3,
    name: 'Student Center',
    type: 'social',
    x: 70,
    y: 30,
    icon: Users,
    color: 'text-green-500',
    description: 'Student activities and services',
    facilities: ['Food Court', 'Meeting Rooms', 'Student Services', 'Lounge']
  },
  {
    id: 4,
    name: 'Dormitory A',
    type: 'housing',
    x: 20,
    y: 60,
    icon: Home,
    color: 'text-orange-500',
    description: 'Undergraduate housing',
    facilities: ['Rooms', 'Common Areas', 'Laundry', 'Study Lounge']
  },
  {
    id: 5,
    name: 'Sports Complex',
    type: 'sports',
    x: 80,
    y: 70,
    icon: Zap,
    color: 'text-red-500',
    description: 'Gymnasium and sports facilities',
    facilities: ['Gym', 'Pool', 'Courts', 'Fitness Center']
  },
  {
    id: 6,
    name: 'Main Cafeteria',
    type: 'dining',
    x: 45,
    y: 65,
    icon: Utensils,
    color: 'text-yellow-500',
    description: 'Primary dining facility',
    facilities: ['Dining Hall', 'Food Stations', 'Outdoor Seating']
  },
  {
    id: 7,
    name: 'Parking Lot A',
    type: 'parking',
    x: 15,
    y: 20,
    icon: Car,
    color: 'text-gray-500',
    description: 'Main parking area',
    facilities: ['200 spaces', 'EV Charging', '24/7 Security']
  },
  {
    id: 8,
    name: 'Campus Quad',
    type: 'outdoor',
    x: 50,
    y: 50,
    icon: Trees,
    color: 'text-green-600',
    description: 'Central outdoor gathering space',
    facilities: ['Benches', 'Events Space', 'Gardens']
  }
];

const buildingTypes = [
  { type: 'academic', label: 'Academic', icon: GraduationCap, color: 'bg-blue-500' },
  { type: 'library', label: 'Library', icon: BookOpen, color: 'bg-purple-500' },
  { type: 'social', label: 'Social', icon: Users, color: 'bg-green-500' },
  { type: 'housing', label: 'Housing', icon: Home, color: 'bg-orange-500' },
  { type: 'sports', label: 'Sports', icon: Zap, color: 'bg-red-500' },
  { type: 'dining', label: 'Dining', icon: Utensils, color: 'bg-yellow-500' },
  { type: 'parking', label: 'Parking', icon: Car, color: 'bg-gray-500' },
  { type: 'outdoor', label: 'Outdoor', icon: Trees, color: 'bg-green-600' }
];

export default function CampusMap() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [filteredTypes, setFilteredTypes] = useState([]);
  const [showDirections, setShowDirections] = useState(false);
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');
  const mapRef = useRef(null);

  const filteredBuildings = buildings.filter(building => {
    const matchesSearch = building.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         building.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filteredTypes.length === 0 || filteredTypes.includes(building.type);
    return matchesSearch && matchesFilter;
  });

  const toggleFilter = (type) => {
    setFilteredTypes(prev => 
      prev.includes(type) 
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const handleBuildingClick = (building) => {
    setSelectedBuilding(building);
  };

  const getDirections = () => {
    if (fromLocation && toLocation) {
      setShowDirections(true);
      // Implement directions logic here
      console.log(`Directions from ${fromLocation} to ${toLocation}`);
    }
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-4">Campus Map</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Explore the campus, find buildings, and get directions to your destination.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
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
                  placeholder="Search buildings..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </motion.div>

            {/* Filters */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-4 rounded-xl"
            >
              <h3 className="font-semibold mb-3">Filter by Type</h3>
              <div className="space-y-2">
                {buildingTypes.map((type) => (
                  <button
                    key={type.type}
                    onClick={() => toggleFilter(type.type)}
                    className={`w-full flex items-center space-x-2 p-2 rounded-lg transition-colors ${
                      filteredTypes.includes(type.type)
                        ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <div className={`w-3 h-3 rounded-full ${type.color}`}></div>
                    <type.icon className="w-4 h-4" />
                    <span className="text-sm">{type.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Directions */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-4 rounded-xl"
            >
              <h3 className="font-semibold mb-3 flex items-center">
                <Route className="w-4 h-4 mr-2" />
                Get Directions
              </h3>
              <div className="space-y-3">
                <input
                  type="text"
                  value={fromLocation}
                  onChange={(e) => setFromLocation(e.target.value)}
                  placeholder="From..."
                  className="w-full p-2 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <input
                  type="text"
                  value={toLocation}
                  onChange={(e) => setToLocation(e.target.value)}
                  placeholder="To..."
                  className="w-full p-2 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <button
                  onClick={getDirections}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </button>
              </div>
            </motion.div>

            {/* Building List */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-4 rounded-xl"
            >
              <h3 className="font-semibold mb-3">Buildings</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {filteredBuildings.map((building) => (
                  <button
                    key={building.id}
                    onClick={() => handleBuildingClick(building)}
                    className={`w-full text-left p-2 rounded-lg transition-colors ${
                      selectedBuilding?.id === building.id
                        ? 'bg-primary-100 dark:bg-primary-900/30'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <building.icon className={`w-4 h-4 ${building.color}`} />
                      <span className="text-sm font-medium">{building.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Map */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card rounded-xl overflow-hidden"
            >
              <div
                ref={mapRef}
                className="relative w-full h-96 lg:h-[600px] bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/20 dark:to-blue-900/20"
              >
                {/* Campus paths */}
                <svg className="absolute inset-0 w-full h-full">
                  <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gray-300 dark:text-gray-600" opacity="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  
                  {/* Paths between buildings */}
                  <path
                    d="M 30% 25% Q 40% 35% 50% 40%"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    className="text-gray-400 dark:text-gray-500"
                    strokeDasharray="5,5"
                  />
                  <path
                    d="M 50% 40% Q 60% 35% 70% 30%"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    className="text-gray-400 dark:text-gray-500"
                    strokeDasharray="5,5"
                  />
                </svg>

                {/* Buildings */}
                {filteredBuildings.map((building) => (
                  <motion.button
                    key={building.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleBuildingClick(building)}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-xl shadow-lg transition-all duration-200 ${
                      selectedBuilding?.id === building.id
                        ? 'ring-4 ring-primary-500 ring-opacity-50'
                        : ''
                    }`}
                    style={{
                      left: `${building.x}%`,
                      top: `${building.y}%`,
                      backgroundColor: buildingTypes.find(t => t.type === building.type)?.color.replace('bg-', '').split('-').map(c => 
                        c === 'blue' ? '#3b82f6' :
                        c === 'purple' ? '#a855f7' :
                        c === 'green' ? building.type === 'outdoor' ? '#16a34a' : '#10b981' :
                        c === 'orange' ? '#f97316' :
                        c === 'red' ? '#ef4444' :
                        c === 'yellow' ? '#eab308' :
                        c === 'gray' ? '#6b7280' : '#3b82f6'
                      )[0]
                    }}
                  >
                    <building.icon className="w-6 h-6 text-white m-auto" />
                  </motion.button>
                ))}

                {/* Building tooltip */}
                {selectedBuilding && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute glass-card p-4 rounded-lg shadow-xl z-10 max-w-xs"
                    style={{
                      left: `${selectedBuilding.x}%`,
                      top: `${selectedBuilding.y - 15}%`,
                      transform: 'translateX(-50%)'
                    }}
                  >
                    <button
                      onClick={() => setSelectedBuilding(null)}
                      className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="flex items-center space-x-2 mb-2">
                      <selectedBuilding.icon className={`w-5 h-5 ${selectedBuilding.color}`} />
                      <h4 className="font-semibold">{selectedBuilding.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {selectedBuilding.description}
                    </p>
                    <div>
                      <h5 className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
                        FACILITIES
                      </h5>
                      <div className="flex flex-wrap gap-1">
                        {selectedBuilding.facilities.map((facility, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-full"
                          >
                            {facility}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Legend */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-4 glass-card p-4 rounded-xl"
            >
              <h3 className="font-semibold mb-3">Legend</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {buildingTypes.map((type) => (
                  <div key={type.type} className="flex items-center space-x-2">
                    <div className={`w-4 h-4 rounded ${type.color}`}></div>
                    <span className="text-sm">{type.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}