/**
 * Dummy data for the NGO LMS application.
 * In a real app this would come from a backend API.
 */

// ─── Users ────────────────────────────────────────────────────────────────────
export const users = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice@example.com',
    password: 'password123',
    role: 'student',
    avatar: 'AJ',
    enrolledCourses: [1, 2, 3],
    joinedAt: '2024-09-01',
  },
  {
    id: 2,
    name: 'Bob Smith',
    email: 'bob@example.com',
    password: 'password123',
    role: 'student',
    avatar: 'BS',
    enrolledCourses: [1, 3],
    joinedAt: '2024-09-05',
  },
  {
    id: 3,
    name: 'Carol White',
    email: 'carol@example.com',
    password: 'password123',
    role: 'teacher',
    avatar: 'CW',
    coursesTaught: [1, 2],
    joinedAt: '2024-08-15',
  },
  {
    id: 4,
    name: 'David Brown',
    email: 'david@example.com',
    password: 'password123',
    role: 'teacher',
    avatar: 'DB',
    coursesTaught: [3],
    joinedAt: '2024-08-20',
  },
  {
    id: 5,
    name: 'Eve Admin',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin',
    avatar: 'EA',
    joinedAt: '2024-01-01',
  },
];

// ─── Courses ───────────────────────────────────────────────────────────────────
export const courses = [
  {
    id: 1,
    title: 'Introduction to Web Development',
    description: 'Learn the fundamentals of HTML, CSS, and JavaScript to build modern websites.',
    category: 'Technology',
    teacherId: 3,
    teacherName: 'Carol White',
    thumbnail: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&q=80',
    enrolledStudents: [1, 2],
    modules: [
      {
        id: 101,
        title: 'Module 1: HTML Basics',
        lessons: [
          { id: 1001, title: 'What is HTML?', type: 'video', duration: '10 min', content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
          { id: 1002, title: 'HTML Tags & Structure', type: 'pdf', duration: '15 min', content: '/files/html-tags.pdf' },
          { id: 1003, title: 'Forms and Inputs', type: 'video', duration: '20 min', content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
        ],
      },
      {
        id: 102,
        title: 'Module 2: CSS Styling',
        lessons: [
          { id: 1004, title: 'CSS Selectors', type: 'video', duration: '12 min', content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
          { id: 1005, title: 'Flexbox Layout', type: 'video', duration: '25 min', content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
          { id: 1006, title: 'Responsive Design', type: 'pdf', duration: '18 min', content: '/files/responsive.pdf' },
        ],
      },
      {
        id: 103,
        title: 'Module 3: JavaScript Essentials',
        lessons: [
          { id: 1007, title: 'Variables and Data Types', type: 'video', duration: '15 min', content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
          { id: 1008, title: 'Functions and Scope', type: 'video', duration: '20 min', content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
        ],
      },
    ],
    resources: [
      { id: 'r101', name: 'HTML Cheat Sheet', type: 'pdf', url: 'https://htmlcheatsheet.com/HTML-Cheat-Sheet.pdf', description: 'Quick reference for all HTML tags' },
      { id: 'r102', name: 'CSS Reference Guide', type: 'pdf', url: 'https://cssreference.io', description: 'Complete CSS property reference' },
      { id: 'r103', name: 'MDN Web Docs', type: 'link', url: 'https://developer.mozilla.org', description: 'Official web documentation' },
    ],
    createdAt: '2024-09-01',
  },
  {
    id: 2,
    title: 'React.js Fundamentals',
    description: 'Deep dive into React.js – components, hooks, state management, and routing.',
    category: 'Technology',
    teacherId: 3,
    teacherName: 'Carol White',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&q=80',
    enrolledStudents: [1],
    modules: [
      {
        id: 201,
        title: 'Module 1: React Basics',
        lessons: [
          { id: 2001, title: 'What is React?', type: 'video', duration: '8 min', content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
          { id: 2002, title: 'JSX & Components', type: 'video', duration: '20 min', content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
        ],
      },
      {
        id: 202,
        title: 'Module 2: Hooks',
        lessons: [
          { id: 2003, title: 'useState & useEffect', type: 'video', duration: '30 min', content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
          { id: 2004, title: 'Custom Hooks', type: 'pdf', duration: '22 min', content: '/files/custom-hooks.pdf' },
        ],
      },
    ],
    resources: [
      { id: 'r201', name: 'React Official Docs', type: 'link', url: 'https://react.dev', description: 'Official React documentation' },
      { id: 'r202', name: 'Hooks Cheat Sheet', type: 'pdf', url: 'https://react.dev/learn', description: 'All React hooks explained' },
    ],
    createdAt: '2024-09-10',
  },
  {
    id: 3,
    title: 'Data Science with Python',
    description: 'Explore data analysis, visualization, and machine learning basics with Python.',
    category: 'Data Science',
    teacherId: 4,
    teacherName: 'David Brown',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80',
    enrolledStudents: [1, 2],
    modules: [
      {
        id: 301,
        title: 'Module 1: Python Refresher',
        lessons: [
          { id: 3001, title: 'Python Basics', type: 'video', duration: '15 min', content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
          { id: 3002, title: 'Lists, Dicts & Sets', type: 'video', duration: '20 min', content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
        ],
      },
      {
        id: 302,
        title: 'Module 2: Pandas & NumPy',
        lessons: [
          { id: 3003, title: 'DataFrames', type: 'video', duration: '25 min', content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
          { id: 3004, title: 'Data Cleaning', type: 'pdf', duration: '18 min', content: '/files/data-cleaning.pdf' },
        ],
      },
    ],
    resources: [
      { id: 'r301', name: 'Python Basics PDF', type: 'pdf', url: 'https://docs.python.org/3/', description: 'Python 3 official documentation' },
      { id: 'r302', name: 'Pandas Documentation', type: 'link', url: 'https://pandas.pydata.org/docs/', description: 'Official Pandas library docs' },
      { id: 'r303', name: 'NumPy Cheat Sheet', type: 'pdf', url: 'https://numpy.org/doc/stable/', description: 'NumPy quick reference' },
    ],
    createdAt: '2024-09-15',
  },
];

// ─── Assignments ───────────────────────────────────────────────────────────────
export const assignments = [
  {
    id: 1,
    courseId: 1,
    title: 'Build a Personal Webpage',
    description: 'Create a personal portfolio webpage using HTML and CSS. Include at least 3 sections.',
    dueDate: '2025-05-15',
    maxScore: 100,
    submissions: [
      { studentId: 1, submittedAt: '2025-05-10', fileUrl: '/submissions/alice-hw1.zip', grade: 88, feedback: 'Great work! Clean layout.' },
      { studentId: 2, submittedAt: '2025-05-12', fileUrl: '/submissions/bob-hw1.zip', grade: null, feedback: null },
    ],
  },
  {
    id: 2,
    courseId: 1,
    title: 'JavaScript Calculator',
    description: 'Build a functional calculator using vanilla JavaScript.',
    dueDate: '2025-06-01',
    maxScore: 100,
    submissions: [],
  },
  {
    id: 3,
    courseId: 2,
    title: 'React Todo App',
    description: 'Build a todo application using React hooks. Implement add, delete, and complete features.',
    dueDate: '2025-05-20',
    maxScore: 100,
    submissions: [
      { studentId: 1, submittedAt: '2025-05-18', fileUrl: '/submissions/alice-react-todo.zip', grade: 95, feedback: 'Excellent implementation!' },
    ],
  },
  {
    id: 4,
    courseId: 3,
    title: 'Data Analysis Report',
    description: 'Analyze a provided dataset using Pandas and create at least 3 visualizations.',
    dueDate: '2025-05-25',
    maxScore: 100,
    submissions: [
      { studentId: 2, submittedAt: '2025-05-22', fileUrl: '/submissions/bob-analysis.zip', grade: null, feedback: null },
    ],
  },
];

// ─── Stats (used by Admin dashboard) ──────────────────────────────────────────
export const stats = {
  totalUsers: 5,
  totalStudents: 2,
  totalTeachers: 2,
  totalAdmins: 1,
  totalCourses: 3,
  totalAssignments: 4,
  enrollmentOverTime: [
    { month: 'Jan', enrollments: 10 },
    { month: 'Feb', enrollments: 18 },
    { month: 'Mar', enrollments: 25 },
    { month: 'Apr', enrollments: 32 },
    { month: 'May', enrollments: 40 },
    { month: 'Jun', enrollments: 55 },
  ],
  coursesByCategory: [
    { category: 'Technology', count: 2 },
    { category: 'Data Science', count: 1 },
  ],
};
