// ═══════════════════════════════════════════════════════════════
// CENTRALIZED MOCK DATA — used across all dashboards
// ═══════════════════════════════════════════════════════════════

// ─── Candidate Profile ───────────────────────────────────────
export const MOCK_CANDIDATE_PROFILE = {
  fullName: "Rahul Sharma",
  title: "Senior Software Engineer",
  experience: 5,
  profileComplete: 85,
  applications: 12,
  profileViews: 47,
  matchScore: 95,
  interviews: 3,
  location: "Shimla, Himachal Pradesh",
  email: "rahul.sharma@email.com",
  phone: "+91-98765-43210",
  skills: ["React", "TypeScript", "Node.js", "AWS", "PostgreSQL", "Docker"],
  preferredCountries: ["Canada", "Australia", "UAE", "UK"],
  education: "B.Tech Computer Science — IIT Mandi (2021)"
};

// ─── Jobs ────────────────────────────────────────────────────
export const MOCK_JOBS = [
  { id: "j1", title: "Senior Frontend Developer", company: "Shopify", location: "Toronto, Canada", salary: "CAD 120K–150K", country: "Canada", skills: ["React", "TypeScript", "GraphQL"], matchScore: 96, experience: 4, status: "active", postedDaysAgo: 2, applicants: 47 },
  { id: "j2", title: "Full Stack Engineer", company: "Atlassian", location: "Sydney, Australia", salary: "AUD 130K–165K", country: "Australia", skills: ["Node.js", "React", "PostgreSQL"], matchScore: 92, experience: 3, status: "active", postedDaysAgo: 1, applicants: 23 },
  { id: "j3", title: "DevOps Engineer", company: "SAP", location: "Berlin, Germany", salary: "EUR 70K–90K", country: "Germany", skills: ["AWS", "Docker", "Kubernetes"], matchScore: 88, experience: 5, status: "active", postedDaysAgo: 3, applicants: 56 },
  { id: "j4", title: "Cloud Architect", company: "Emirates Group", location: "Dubai, UAE", salary: "AED 35K–50K/mo", country: "UAE", skills: ["Azure", "Terraform", "CI/CD"], matchScore: 91, experience: 6, status: "active", postedDaysAgo: 5, applicants: 12 },
  { id: "j5", title: "Data Engineer", company: "Spotify", location: "London, UK", salary: "GBP 75K–95K", country: "UK", skills: ["Python", "Spark", "Airflow"], matchScore: 85, experience: 4, status: "active", postedDaysAgo: 1, applicants: 34 },
  { id: "j6", title: "Backend Developer", company: "Grab", location: "Singapore", salary: "SGD 90K–120K", country: "Singapore", skills: ["Go", "Microservices", "Kafka"], matchScore: 82, experience: 3, status: "active", postedDaysAgo: 4, applicants: 19 },
  { id: "j7", title: "Registered Nurse (ICU)", company: "Royal Melbourne Hospital", location: "Melbourne, Australia", salary: "AUD 72K–95K", country: "Australia", skills: ["ICU", "Critical Care", "AHPRA"], matchScore: 94, experience: 3, status: "active", postedDaysAgo: 1, applicants: 23 },
  { id: "j8", title: "Hospitality Manager", company: "Jumeirah Hotels Group", location: "Dubai, UAE", salary: "AED 15K–22K/mo", country: "UAE", skills: ["F&B", "Operations", "Luxury"], matchScore: 87, experience: 5, status: "active", postedDaysAgo: 3, applicants: 56 },
  { id: "j9", title: "Mechanical Engineer", company: "Siemens Energy", location: "Berlin, Germany", salary: "EUR 55K–75K", country: "Germany", skills: ["CAD", "FEA", "Manufacturing"], matchScore: 89, experience: 4, status: "paused", postedDaysAgo: 7, applicants: 31 },
  { id: "j10", title: "Product Manager", company: "Canva", location: "Sydney, Australia", salary: "AUD 140K–180K", country: "Australia", skills: ["Agile", "Roadmaps", "User Research"], matchScore: 79, experience: 5, status: "active", postedDaysAgo: 2, applicants: 41 },
  { id: "j11", title: "Cybersecurity Analyst", company: "Deloitte", location: "Toronto, Canada", salary: "CAD 85K–110K", country: "Canada", skills: ["SIEM", "Pen Testing", "ISO 27001"], matchScore: 76, experience: 3, status: "active", postedDaysAgo: 6, applicants: 15 },
  { id: "j12", title: "AI/ML Engineer", company: "DeepMind", location: "London, UK", salary: "GBP 90K–130K", country: "UK", skills: ["PyTorch", "NLP", "Computer Vision"], matchScore: 93, experience: 4, status: "active", postedDaysAgo: 1, applicants: 67 },
];

// ─── Applications ────────────────────────────────────────────
export const MOCK_APPLICATIONS = [
  { id: "a1", jobTitle: "Senior Frontend Developer", company: "Shopify", country: "🇨🇦 Canada", status: "interview", matchScore: 96, appliedAt: "2026-03-18" },
  { id: "a2", jobTitle: "Full Stack Engineer", company: "Atlassian", country: "🇦🇺 Australia", status: "review", matchScore: 92, appliedAt: "2026-03-20" },
  { id: "a3", jobTitle: "DevOps Engineer", company: "SAP", country: "🇩🇪 Germany", status: "submitted", matchScore: 88, appliedAt: "2026-03-23" },
  { id: "a4", jobTitle: "Cloud Architect", company: "Emirates Group", country: "🇦🇪 UAE", status: "offered", matchScore: 91, appliedAt: "2026-03-10" },
  { id: "a5", jobTitle: "AI/ML Engineer", company: "DeepMind", country: "🇬🇧 UK", status: "interview", matchScore: 93, appliedAt: "2026-03-15" },
  { id: "a6", jobTitle: "Data Engineer", company: "Spotify", country: "🇬🇧 UK", status: "rejected", matchScore: 85, appliedAt: "2026-03-05" },
  { id: "a7", jobTitle: "Backend Developer", company: "Grab", country: "🇸🇬 Singapore", status: "submitted", matchScore: 82, appliedAt: "2026-03-25" },
  { id: "a8", jobTitle: "Product Manager", company: "Canva", country: "🇦🇺 Australia", status: "review", matchScore: 79, appliedAt: "2026-03-22" },
];

// ─── Interviews ──────────────────────────────────────────────
export const MOCK_INTERVIEWS = [
  { company: "Shopify", role: "Senior Frontend Developer", date: "Mar 28, 2026", time: "10:00 AM EST", type: "Video Call" },
  { company: "Emirates Group", role: "Cloud Architect", date: "Apr 2, 2026", time: "2:00 PM GST", type: "In-Person" },
  { company: "DeepMind", role: "AI/ML Engineer", date: "Apr 5, 2026", time: "3:30 PM GMT", type: "Technical Round" },
  { company: "Atlassian", role: "Full Stack Engineer", date: "Apr 10, 2026", time: "11:00 AM AEST", type: "Panel Interview" },
];

// ─── Candidate List (for Agent view) ─────────────────────────
export const MOCK_CANDIDATES_LIST = [
  { id: "c1", fullName: "Rahul Sharma", location: "Shimla, HP", experience: 5, skills: ["React", "Node.js", "AWS", "TypeScript"], matchScore: 96, preferredCountries: ["canada", "australia"], status: "Available", email: "rahul@email.com", phone: "+91-98765-43210" },
  { id: "c2", fullName: "Priya Verma", location: "Mandi, HP", experience: 4, skills: ["Python", "Machine Learning", "TensorFlow"], matchScore: 92, preferredCountries: ["uk", "canada"], status: "In Process", email: "priya@email.com", phone: "+91-98765-43211" },
  { id: "c3", fullName: "Amit Thakur", location: "Kangra, HP", experience: 7, skills: ["DevOps", "Docker", "Kubernetes", "Azure"], matchScore: 89, preferredCountries: ["uae", "australia"], status: "Available", email: "amit@email.com", phone: "+91-98765-43212" },
  { id: "c4", fullName: "Neha Gupta", location: "Solan, HP", experience: 3, skills: ["Nursing", "ICU", "Critical Care", "AHPRA"], matchScore: 94, preferredCountries: ["australia", "uk"], status: "Placed", email: "neha@email.com", phone: "+91-98765-43213" },
  { id: "c5", fullName: "Sanjay Kumar", location: "Kullu, HP", experience: 6, skills: ["Hospitality", "F&B Management", "Operations"], matchScore: 87, preferredCountries: ["uae", "canada"], status: "Available", email: "sanjay@email.com", phone: "+91-98765-43214" },
  { id: "c6", fullName: "Anjali Devi", location: "Hamirpur, HP", experience: 2, skills: ["Data Analysis", "SQL", "Excel", "Tableau"], matchScore: 83, preferredCountries: ["canada", "uk"], status: "In Process", email: "anjali@email.com", phone: "+91-98765-43215" },
  { id: "c7", fullName: "Vikram Singh", location: "Bilaspur, HP", experience: 8, skills: ["Mechanical Eng.", "CAD", "Manufacturing"], matchScore: 91, preferredCountries: ["uae", "australia"], status: "Available", email: "vikram@email.com", phone: "+91-98765-43216" },
  { id: "c8", fullName: "Meera Rana", location: "Chamba, HP", experience: 4, skills: ["Java", "Spring Boot", "Microservices"], matchScore: 88, preferredCountries: ["canada", "uk"], status: "Available", email: "meera@email.com", phone: "+91-98765-43217" },
  { id: "c9", fullName: "Deepak Chauhan", location: "Una, HP", experience: 5, skills: ["React Native", "Flutter", "Firebase"], matchScore: 85, preferredCountries: ["singapore", "uae"], status: "In Process", email: "deepak@email.com", phone: "+91-98765-43218" },
  { id: "c10", fullName: "Sunita Thakur", location: "Kinnaur, HP", experience: 3, skills: ["Pharmacy", "Clinical Research", "GMP"], matchScore: 80, preferredCountries: ["australia", "canada"], status: "Available", email: "sunita@email.com", phone: "+91-98765-43219" },
  { id: "c11", fullName: "Rajesh Negi", location: "Lahaul, HP", experience: 6, skills: ["Electrical Eng.", "PLC", "SCADA"], matchScore: 86, preferredCountries: ["uae", "uk"], status: "Placed", email: "rajesh@email.com", phone: "+91-98765-43220" },
  { id: "c12", fullName: "Kavita Sharma", location: "Sirmaur, HP", experience: 4, skills: ["UI/UX Design", "Figma", "Adobe XD"], matchScore: 90, preferredCountries: ["canada", "australia"], status: "Available", email: "kavita@email.com", phone: "+91-98765-43221" },
];

// ─── Agent Profile ───────────────────────────────────────────
export const MOCK_AGENT_PROFILE = {
  agencyName: "Global Talent Solutions",
  licenseNumber: "HP-AGT-2024-001",
  specializations: ["IT", "Healthcare", "Engineering"],
  rating: 4.8,
  totalPlacements: 234,
  totalCandidates: 1247,
  activeJobs: 89,
  revenue: "₹45.2L"
};

// ─── Employer Profile ────────────────────────────────────────
export const MOCK_EMPLOYER_PROFILE = {
  companyName: "TechNova Global",
  industry: "Information Technology",
  location: "Toronto, Canada",
  activeJobs: 23,
  totalApplications: 456,
  successfulHires: 45,
  avgHireTime: 12,
};

// ─── Partner Agents ──────────────────────────────────────────
export const MOCK_PARTNER_AGENTS = [
  { id: "ag1", agencyName: "Global Talent Solutions", placements: 156, status: "Active", rating: 4.8 },
  { id: "ag2", agencyName: "CareerBridge India", placements: 89, status: "Active", rating: 4.5 },
  { id: "ag3", agencyName: "HireWise Recruiters", placements: 67, status: "Partner", rating: 4.3 },
  { id: "ag4", agencyName: "Overseas Connect HP", placements: 45, status: "Active", rating: 4.6 },
  { id: "ag5", agencyName: "Indo-Pacific Talent", placements: 34, status: "Partner", rating: 4.1 },
];

// ─── Applicant List (for Employer view) ──────────────────────
export const MOCK_APPLICANT_LIST = [
  { id: "ap1", name: "Rajesh Kumar", job: "Senior Software Engineer", experience: "5 years • React, Node.js", matchScore: 95, status: "Shortlisted", appliedAt: "2026-03-20" },
  { id: "ap2", name: "Anita Verma", job: "Data Scientist", experience: "4 years • Python, ML", matchScore: 88, status: "Screening", appliedAt: "2026-03-21" },
  { id: "ap3", name: "Sanjay Gupta", job: "DevOps Engineer", experience: "6 years • AWS, Docker", matchScore: 92, status: "Interview", appliedAt: "2026-03-18" },
  { id: "ap4", name: "Priya Desai", job: "Product Manager", experience: "4 years • Agile, Scrum", matchScore: 86, status: "Screening", appliedAt: "2026-03-22" },
  { id: "ap5", name: "Vikram Patel", job: "Senior Software Engineer", experience: "7 years • Java, Spring", matchScore: 90, status: "Shortlisted", appliedAt: "2026-03-19" },
  { id: "ap6", name: "Neha Singh", job: "UI/UX Designer", experience: "3 years • Figma, Adobe", matchScore: 84, status: "New", appliedAt: "2026-03-25" },
  { id: "ap7", name: "Amit Sharma", job: "Data Scientist", experience: "5 years • PyTorch, NLP", matchScore: 91, status: "Interview", appliedAt: "2026-03-17" },
  { id: "ap8", name: "Kavita Joshi", job: "DevOps Engineer", experience: "4 years • K8s, Terraform", matchScore: 87, status: "Screening", appliedAt: "2026-03-23" },
  { id: "ap9", name: "Deepak Rao", job: "Senior Software Engineer", experience: "6 years • Go, gRPC", matchScore: 93, status: "Shortlisted", appliedAt: "2026-03-16" },
  { id: "ap10", name: "Sunita Chauhan", job: "Product Manager", experience: "5 years • Data, Strategy", matchScore: 82, status: "New", appliedAt: "2026-03-26" },
];

// ─── Admin Metrics ───────────────────────────────────────────
export const MOCK_ADMIN_METRICS = {
  totalCandidates: 15420,
  totalJobs: 1245,
  totalPlacements: 3450,
  totalAgents: 45,
  totalEmployers: 128,
  totalRevenue: "₹2.3Cr",
  growth: { candidates: 12.4, jobs: 8.2, placements: 15.6, agents: 5.0 },
  aiPerformance: { matchAccuracy: 94.2, responseTime: 0.8, matchesGenerated: 145000 },
};

// ─── Admin User List ─────────────────────────────────────────
export const MOCK_ADMIN_USERS = [
  { id: "u1", username: "rahul_sharma", email: "rahul@email.com", role: "candidate", registeredAt: "2026-01-15", status: "active" },
  { id: "u2", username: "priya_verma", email: "priya@email.com", role: "candidate", registeredAt: "2026-01-20", status: "active" },
  { id: "u3", username: "global_talent", email: "info@globaltalent.com", role: "agent", registeredAt: "2026-02-01", status: "active" },
  { id: "u4", username: "careerbridge", email: "hr@careerbridge.in", role: "agent", registeredAt: "2026-02-10", status: "active" },
  { id: "u5", username: "technova_hr", email: "hr@technova.com", role: "employer", registeredAt: "2026-02-15", status: "active" },
  { id: "u6", username: "siemens_recruit", email: "recruit@siemens.com", role: "employer", registeredAt: "2026-02-20", status: "active" },
  { id: "u7", username: "deepak_chauhan", email: "deepak@email.com", role: "candidate", registeredAt: "2026-03-01", status: "suspended" },
  { id: "u8", username: "hirewise", email: "contact@hirewise.in", role: "agent", registeredAt: "2026-03-05", status: "pending" },
  { id: "u9", username: "kavita_sharma", email: "kavita@email.com", role: "candidate", registeredAt: "2026-03-10", status: "active" },
  { id: "u10", username: "jumeirah_hr", email: "hr@jumeirah.com", role: "employer", registeredAt: "2026-03-12", status: "active" },
];

// ═══════════════════════════════════════════════════════════════
// CHART DATA
// ═══════════════════════════════════════════════════════════════

// ─── Monthly Stats (12 months) ───────────────────────────────
export const MOCK_MONTHLY_STATS = [
  { month: "Apr", candidates: 820, jobs: 65, placements: 180, revenue: 320 },
  { month: "May", candidates: 950, jobs: 78, placements: 210, revenue: 375 },
  { month: "Jun", candidates: 1100, jobs: 92, placements: 245, revenue: 410 },
  { month: "Jul", candidates: 1250, jobs: 88, placements: 260, revenue: 445 },
  { month: "Aug", candidates: 1380, jobs: 105, placements: 290, revenue: 520 },
  { month: "Sep", candidates: 1520, jobs: 115, placements: 320, revenue: 580 },
  { month: "Oct", candidates: 1650, jobs: 125, placements: 350, revenue: 610 },
  { month: "Nov", candidates: 1420, jobs: 110, placements: 310, revenue: 550 },
  { month: "Dec", candidates: 1280, jobs: 95, placements: 280, revenue: 490 },
  { month: "Jan", candidates: 1550, jobs: 130, placements: 340, revenue: 620 },
  { month: "Feb", candidates: 1780, jobs: 142, placements: 380, revenue: 680 },
  { month: "Mar", candidates: 1920, jobs: 155, placements: 410, revenue: 750 },
];

// ─── Country Distribution ────────────────────────────────────
export const MOCK_COUNTRY_DISTRIBUTION = [
  { country: "Canada", candidates: 4250, color: "#3B82F6" },
  { country: "Australia", candidates: 3180, color: "#10B981" },
  { country: "UAE", candidates: 2890, color: "#F59E0B" },
  { country: "UK", candidates: 2340, color: "#8B5CF6" },
  { country: "Germany", candidates: 1560, color: "#EF4444" },
  { country: "Singapore", candidates: 890, color: "#06B6D4" },
  { country: "New Zealand", candidates: 450, color: "#EC4899" },
  { country: "Japan", candidates: 320, color: "#14B8A6" },
];

// ─── Skill Distribution ─────────────────────────────────────
export const MOCK_SKILL_DISTRIBUTION = [
  { skill: "Software Dev", candidates: 2450 },
  { skill: "Nursing", candidates: 1820 },
  { skill: "Hospitality", candidates: 1540 },
  { skill: "Engineering", candidates: 1230 },
  { skill: "Data Science", candidates: 980 },
  { skill: "Healthcare", candidates: 870 },
  { skill: "Finance", candidates: 760 },
  { skill: "Teaching", candidates: 650 },
  { skill: "Construction", candidates: 540 },
  { skill: "Agriculture", candidates: 420 },
];

// ─── Application Funnel ─────────────────────────────────────
export const MOCK_APPLICATION_FUNNEL = [
  { stage: "Applications", count: 456, fill: "#3B82F6" },
  { stage: "Screening", count: 234, fill: "#8B5CF6" },
  { stage: "Interviews", count: 89, fill: "#F59E0B" },
  { stage: "Offers", count: 34, fill: "#10B981" },
  { stage: "Hired", count: 23, fill: "#06B6D4" },
];

// ─── District Data ───────────────────────────────────────────
export const MOCK_DISTRICT_DATA = [
  { district: "Kangra", candidates: 3855 },
  { district: "Mandi", candidates: 2775 },
  { district: "Shimla", candidates: 2313 },
  { district: "Solan", candidates: 1850 },
  { district: "Hamirpur", candidates: 1640 },
  { district: "Bilaspur", candidates: 1420 },
  { district: "Una", candidates: 1280 },
  { district: "Kullu", candidates: 1100 },
  { district: "Sirmaur", candidates: 950 },
  { district: "Chamba", candidates: 820 },
  { district: "Kinnaur", candidates: 450 },
  { district: "Lahaul", candidates: 320 },
];

// ─── Weekly Activity ─────────────────────────────────────────
export const MOCK_WEEKLY_ACTIVITY = [
  { day: "Mon", applications: 45, interviews: 8, placements: 3 },
  { day: "Tue", applications: 52, interviews: 12, placements: 5 },
  { day: "Wed", applications: 38, interviews: 6, placements: 2 },
  { day: "Thu", applications: 65, interviews: 15, placements: 7 },
  { day: "Fri", applications: 72, interviews: 10, placements: 4 },
  { day: "Sat", applications: 28, interviews: 4, placements: 1 },
  { day: "Sun", applications: 15, interviews: 2, placements: 0 },
];

// ─── Revenue Data ────────────────────────────────────────────
export const MOCK_REVENUE_DATA = [
  { month: "Apr", revenue: 320, target: 300 },
  { month: "May", revenue: 375, target: 350 },
  { month: "Jun", revenue: 410, target: 400 },
  { month: "Jul", revenue: 445, target: 420 },
  { month: "Aug", revenue: 520, target: 480 },
  { month: "Sep", revenue: 580, target: 550 },
  { month: "Oct", revenue: 610, target: 600 },
  { month: "Nov", revenue: 550, target: 620 },
  { month: "Dec", revenue: 490, target: 580 },
  { month: "Jan", revenue: 620, target: 600 },
  { month: "Feb", revenue: 680, target: 650 },
  { month: "Mar", revenue: 750, target: 700 },
];

// ─── Skill Radar Data (for Candidate) ────────────────────────
export const MOCK_SKILL_RADAR = [
  { skill: "Frontend", candidate: 95, required: 85 },
  { skill: "Backend", candidate: 80, required: 90 },
  { skill: "DevOps", candidate: 70, required: 75 },
  { skill: "Database", candidate: 85, required: 80 },
  { skill: "Cloud", candidate: 75, required: 85 },
  { skill: "Testing", candidate: 90, required: 70 },
];
