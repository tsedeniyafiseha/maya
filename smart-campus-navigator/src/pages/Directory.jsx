import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Phone, 
  Mail, 
  MapPin, 
  Building, 
  Users, 
  GraduationCap,
  Briefcase,
  Book,
  Heart,
  Zap,
  Shield,
  Coffee,
  Star
} from 'lucide-react';

const departments = [
  {
    id: 1,
    name: 'Computer Science',
    category: 'academic',
    icon: GraduationCap,
    building: 'Engineering Building',
    floor: '2nd Floor',
    phone: '(555) 123-4567',
    email: 'cs@university.edu',
    description: 'Department of Computer Science and Software Engineering',
    head: 'Dr. Sarah Johnson',
    staff: 12,
    color: 'text-blue-500'
  },
  {
    id: 2,
    name: 'Registrar Office',
    category: 'administrative',
    icon: Briefcase,
    building: 'Administration Building',
    floor: '1st Floor',
    phone: '(555) 234-5678',
    email: 'registrar@university.edu',
    description: 'Student registration, transcripts, and academic records',
    head: 'Ms. Emily Davis',
    staff: 8,
    color: 'text-green-500'
  },
  {
    id: 3,
    name: 'Library Services',
    category: 'academic',
    icon: Book,
    building: 'Main Library',
    floor: 'Ground Floor',
    phone: '(555) 345-6789',
    email: 'library@university.edu',
    description: 'Library resources, research assistance, and study spaces',
    head: 'Dr. Michael Chen',
    staff: 15,
    color: 'text-purple-500'
  },
  {
    id: 4,
    name: 'Student Health Center',
    category: 'health',
    icon: Heart,
    building: 'Health Center',
    floor: 'All Floors',
    phone: '(555) 456-7890',
    email: 'health@university.edu',
    description: 'Medical services, wellness programs, and health education',
    head: 'Dr. Lisa Rodriguez',
    staff: 20,
    color: 'text-red-500'
  },
  {
    id: 5,
    name: 'Campus Security',
    category: 'safety',
    icon: Shield,
    building: 'Security Building',
    floor: 'Ground Floor',
    phone: '(555) 567-8901',
    email: 'security@university.edu',
    description: '24/7 campus safety and security services',
    head: 'Officer James Wilson',
    staff: 25,
    color: 'text-orange-500'
  },
  {
    id: 6,
    name: 'IT Help Desk',
    category: 'technical',
    icon: Zap,
    building: 'Student Center',
    floor: 'Basement',
    phone: '(555) 678-9012',
    email: 'helpdesk@university.edu',
    description: 'Technical support for students and staff',
    head: 'Mr. David Park',
    staff: 10,
    color: 'text-yellow-500'
  },
  {
    id: 7,
    name: 'Dining Services',
    category: 'services',
    icon: Coffee,
    building: 'Main Cafeteria',
    floor: 'Ground Floor',
    phone: '(555) 789-0123',
    email: 'dining@university.edu',
    description: 'Food services, meal plans, and catering',
    head: 'Ms. Amanda Thompson',
    staff: 35,
    color: 'text-pink-500'
  }
];

const staffMembers = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    title: 'Department Head - Computer Science',
    department: 'Computer Science',
    email: 's.johnson@university.edu',
    phone: '(555) 123-4567',
    office: 'Eng-205',
    hours: 'Mon-Fri 9:00 AM - 5:00 PM',
    specialization: 'Artificial Intelligence, Machine Learning',
    image: null,
    featured: true
  },
  {
    id: 2,
    name: 'Prof. Michael Chen',
    title: 'Professor of Mathematics',
    department: 'Mathematics',
    email: 'm.chen@university.edu',
    phone: '(555) 234-5678',
    office: 'Math-301',
    hours: 'Mon-Wed-Fri 10:00 AM - 4:00 PM',
    specialization: 'Applied Mathematics, Statistics',
    image: null,
    featured: false
  },
  {
    id: 3,
    name: 'Dr. Emily Davis',
    title: 'Registrar',
    department: 'Registrar Office',
    email: 'e.davis@university.edu',
    phone: '(555) 345-6789',
    office: 'Admin-102',
    hours: 'Mon-Fri 8:00 AM - 5:00 PM',
    specialization: 'Academic Records, Student Services',
    image: null,
    featured: true
  },
  {
    id: 4,
    name: 'Dr. Lisa Rodriguez',
    title: 'Director - Health Center',
    department: 'Student Health Center',
    email: 'l.rodriguez@university.edu',
    phone: '(555) 456-7890',
    office: 'Health-201',
    hours: 'Mon-Fri 8:00 AM - 6:00 PM',
    specialization: 'Internal Medicine, Student Health',
    image: null,
    featured: true
  },
  {
    id: 5,
    name: 'Prof. Robert Kim',
    title: 'Professor of Psychology',
    department: 'Psychology',
    email: 'r.kim@university.edu',
    phone: '(555) 567-8901',
    office: 'Psych-205',
    hours: 'Tue-Thu 9:00 AM - 3:00 PM',
    specialization: 'Cognitive Psychology, Research Methods',
    image: null,
    featured: false
  },
  {
    id: 6,
    name: 'Ms. Amanda Thompson',
    title: 'Director - Dining Services',
    department: 'Dining Services',
    email: 'a.thompson@university.edu',
    phone: '(555) 678-9012',
    office: 'Dining-101',
    hours: 'Mon-Fri 7:00 AM - 7:00 PM',
    specialization: 'Food Service Management, Nutrition',
    image: null,
    featured: false
  }
];

const categories = [
  { id: 'academic', label: 'Academic', color: 'text-blue-500' },
  { id: 'administrative', label: 'Administrative', color: 'text-green-500' },
  { id: 'health', label: 'Health & Wellness', color: 'text-red-500' },
  { id: 'safety', label: 'Safety & Security', color: 'text-orange-500' },
  { id: 'technical', label: 'Technical Support', color: 'text-yellow-500' },
  { id: 'services', label: 'Student Services', color: 'text-pink-500' }
];

export default function Directory() {
  const [activeTab, setActiveTab] = useState('departments');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');

  const filteredDepartments = departments.filter(dept => {
    const matchesSearch = dept.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dept.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || dept.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredStaff = staffMembers.filter(staff => {
    const matchesSearch = staff.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         staff.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         staff.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         staff.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDepartment = !selectedDepartment || staff.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  const featuredStaff = filteredStaff.filter(staff => staff.featured);

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Campus Directory</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Find departments, staff, and contact information across campus
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6"
        >
          <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
            {[
              { id: 'departments', label: 'Departments' },
              { id: 'staff', label: 'Staff Directory' }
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
                  placeholder={`Search ${activeTab}...`}
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </motion.div>

            {/* Category/Department Filter */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-4 rounded-xl"
            >
              <h3 className="font-semibold mb-3">
                {activeTab === 'departments' ? 'Categories' : 'Departments'}
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => {
                    if (activeTab === 'departments') {
                      setSelectedCategory('');
                    } else {
                      setSelectedDepartment('');
                    }
                  }}
                  className={`w-full text-left p-2 rounded-lg transition-colors ${
                    (activeTab === 'departments' ? selectedCategory : selectedDepartment) === ''
                      ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  All {activeTab === 'departments' ? 'Categories' : 'Departments'}
                </button>
                
                {activeTab === 'departments' ? (
                  categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left p-2 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <span className="text-sm">{category.label}</span>
                    </button>
                  ))
                ) : (
                  [...new Set(staffMembers.map(staff => staff.department))].map((dept) => (
                    <button
                      key={dept}
                      onClick={() => setSelectedDepartment(dept)}
                      className={`w-full text-left p-2 rounded-lg transition-colors ${
                        selectedDepartment === dept
                          ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <span className="text-sm">{dept}</span>
                    </button>
                  ))
                )}
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-4 rounded-xl"
            >
              <h3 className="font-semibold mb-3">Directory Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Departments</span>
                  <span className="font-semibold">{departments.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Staff Members</span>
                  <span className="font-semibold">{staffMembers.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Total Staff</span>
                  <span className="font-semibold">{departments.reduce((sum, dept) => sum + dept.staff, 0)}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'departments' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                {filteredDepartments.length === 0 ? (
                  <div className="text-center py-12">
                    <Building className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400 mb-2">
                      No departments found
                    </h3>
                    <p className="text-gray-500 dark:text-gray-500">
                      Try adjusting your search or filters
                    </p>
                  </div>
                ) : (
                  filteredDepartments.map((department, index) => (
                    <motion.div
                      key={department.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass-card rounded-xl p-6 floating-card"
                    >
                      <div className="flex items-start space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                          <department.icon className="w-8 h-8 text-white" />
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="text-xl font-semibold mb-2">{department.name}</h3>
                              <p className="text-gray-600 dark:text-gray-400 mb-2">
                                {department.description}
                              </p>
                            </div>
                            
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              categories.find(c => c.id === department.category)?.color || 'text-gray-500'
                            } bg-gray-100 dark:bg-gray-700`}>
                              {categories.find(c => c.id === department.category)?.label}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                              <MapPin className="w-4 h-4" />
                              <span>{department.building}, {department.floor}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                              <Phone className="w-4 h-4" />
                              <span>{department.phone}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                              <Mail className="w-4 h-4" />
                              <span>{department.email}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                              <Users className="w-4 h-4" />
                              <span>{department.staff} staff members</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="text-sm text-gray-600 dark:text-gray-400">Department Head: </span>
                              <span className="text-sm font-medium">{department.head}</span>
                            </div>
                            
                            <div className="flex space-x-2">
                              <button className="btn-secondary text-sm px-4 py-2">
                                Contact
                              </button>
                              <button className="btn-primary text-sm px-4 py-2">
                                View Details
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </motion.div>
            )}

            {activeTab === 'staff' && (
              <div>
                {/* Featured Staff */}
                {featuredStaff.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                  >
                    <h2 className="text-xl font-bold mb-4 flex items-center">
                      <Star className="w-5 h-5 text-yellow-500 mr-2" />
                      Featured Staff
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {featuredStaff.slice(0, 2).map((staff) => (
                        <div
                          key={staff.id}
                          className="glass-card rounded-xl p-6 floating-card"
                        >
                          <div className="flex items-start space-x-4">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                              <span className="text-white font-semibold text-lg">
                                {staff.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold mb-1">{staff.name}</h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                {staff.title}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-500">
                                {staff.specialization}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* All Staff */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h2 className="text-xl font-bold mb-4">All Staff</h2>
                  <div className="space-y-4">
                    {filteredStaff.length === 0 ? (
                      <div className="text-center py-12">
                        <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400 mb-2">
                          No staff members found
                        </h3>
                        <p className="text-gray-500 dark:text-gray-500">
                          Try adjusting your search or filters
                        </p>
                      </div>
                    ) : (
                      filteredStaff.map((staff, index) => (
                        <motion.div
                          key={staff.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="glass-card rounded-xl p-6 floating-card"
                        >
                          <div className="flex items-start space-x-4">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                              <span className="text-white font-semibold text-lg">
                                {staff.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-3">
                                <div>
                                  <h3 className="text-lg font-semibold mb-1">{staff.name}</h3>
                                  <p className="text-gray-600 dark:text-gray-400 mb-1">
                                    {staff.title}
                                  </p>
                                  <p className="text-sm text-gray-500 dark:text-gray-500 mb-2">
                                    {staff.department}
                                  </p>
                                  <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {staff.specialization}
                                  </p>
                                </div>
                                
                                {staff.featured && (
                                  <Star className="w-5 h-5 text-yellow-500" />
                                )}
                              </div>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                                  <Mail className="w-4 h-4" />
                                  <span>{staff.email}</span>
                                </div>
                                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                                  <Phone className="w-4 h-4" />
                                  <span>{staff.phone}</span>
                                </div>
                                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                                  <MapPin className="w-4 h-4" />
                                  <span>Office: {staff.office}</span>
                                </div>
                                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                                  <Building className="w-4 h-4" />
                                  <span>{staff.hours}</span>
                                </div>
                              </div>
                              
                              <div className="flex space-x-2">
                                <button className="btn-secondary text-sm px-4 py-2">
                                  Email
                                </button>
                                <button className="btn-primary text-sm px-4 py-2">
                                  View Profile
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}