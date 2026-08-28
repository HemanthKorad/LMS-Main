export const stats = [
  { label: "Active Courses", value: "128", change: "+12% vs last month" },
  { label: "Total Learners", value: "9,430", change: "+8% vs last month" },
  { label: "Completion Rate", value: "86%", change: "+4% vs last month" },
  { label: "Avg. Rating", value: "4.7", change: "+0.3 vs last month" }
];

export const courses = [
  {
    id: "1",
    title: "Leadership in Tech",
    status: "Active",
    category: "Management",
    description: "Empower managers with real-world coaching frameworks.",
    learners: 1240,
    rating: 4.8,
    duration: "6 weeks",
    instructor: "Abhilash"
  },
  {
    id: "2",
    title: "Full Stack Development",
    status: "Active",
    category: "web Development",
    description: "Build scalable apps with hands-on labs and projects.",
    learners: 1000,
    rating: 4.9,
    duration: "8 weeks",
    instructor: "Shobik"
  },
  {
    id: "3",
    title: "Product Design Sprint",
    status: "Active",
    category: "Design",
    description: "Go from discovery to prototype using sprint rituals.",
    learners: 760,
    rating: 4.9,
    duration: "4 weeks",
    instructor: "Bharath"
  },
  {
    id: "4",
    title: "Data Analytics Essentials",
    status: "Paused",
    category: "Data",
    description: "Master dashboards, reporting, and decision insights.",
    learners: 650,
    rating: 4.5,
    duration: "5 weeks",
    instructor: "Deepak"
  }
];

export const students = [
  {
    id: "s1",
    name: "Hemanth",
    cohort: "Oct 2024",
    courses: "3",
    progress: "78%",
    status: "Active"
  },
  {
    id: "s2",
    name: " Nassera",
    cohort: "Jul 2024",
    courses: "2",
    progress: "92%",
    status: "Active"
  },
  {
    id: "s3",
    name: "Rajesh",
    cohort: "Oct 2024",
    courses: "3",
    progress: "55%",
    status: "At risk"
  },
  {
    id: "s4",
    name: "Samir",
    cohort: "Jan 2024",
    courses: "5",
    progress: "100%",
    status: "Completed"
  }
];

export const instructors = [
  {
    id: "i1",
    name: "Shobik",
    speciality: "Web Development",
    courses: "4",
    rating: "4.9",
    learners: "2,200"
  },
  {
    id: "i2",
    name: "Deepak",
    speciality: "Engineering",
    courses: "5",
    rating: "4.7",
    learners: "1,950"
  },
  {
    id: "i3",
    name: "Bharath",
    speciality: "Design",
    courses: "3",
    rating: "4.8",
    learners: "1,120"
  },
  {
    id: "i4",
    name: "Abhilsh",
    speciality: "Leadership in Tech",
    courses: "1",
    rating: "4.8",
    learners: "1,120"
  }
];
