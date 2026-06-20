// Central mock data for the Wazar Village Portal.
// This will be replaced by the Neon database in a later step.

export type Member = {
  id: string
  name: string
  photo: string
  occupation: string
  education: string
  mobile: string
  mobileVisible: boolean
  address: string
  family: string
}

export type Topper = {
  id: string
  name: string
  photo: string
  percentage: number
  institution: string
  year: string
  achievement: string
  level: 'School' | 'College' | 'Competitive'
}

export type VillageEvent = {
  id: string
  title: string
  category: 'Festival' | 'Sports' | 'Cultural' | 'Panchayat'
  date: string // ISO
  location: string
  description: string
  image: string
}

export type Article = {
  id: string
  title: string
  category: 'Agriculture' | 'Career' | 'Health' | 'Government' | 'Technology'
  author: string
  date: string
  excerpt: string
  image: string
  readMinutes: number
}

export type Book = {
  id: string
  title: string
  author: string
  category: string
  stream: 'MBBS' | 'B.Tech CSE' | 'Notes'
  cover: string
  pages: number
}

export type Announcement = {
  id: string
  title: string
  date: string
  tag: string
}

const ph = (text: string, w = 400, h = 400) =>
  `/placeholder.svg?height=${h}&width=${w}&query=${encodeURIComponent(text)}`

export const announcements: Announcement[] = [
  { id: 'a1', title: 'Gram Panchayat meeting on water supply — Sunday 10 AM', date: '2026-06-21', tag: 'Panchayat' },
  { id: 'a2', title: 'Free health camp at the Primary Health Centre this week', date: '2026-06-19', tag: 'Health' },
  { id: 'a3', title: 'Scholarship forms for class 10 toppers now open', date: '2026-06-17', tag: 'Education' },
  { id: 'a4', title: 'Monsoon sowing advisory released for kharif crops', date: '2026-06-15', tag: 'Farming' },
]

export const members: Member[] = [
  { id: 'm1', name: 'Ramesh Patil', photo: ph('indian farmer man portrait'), occupation: 'Farmer', education: 'SSC', mobile: '+91 98765 43210', mobileVisible: true, address: 'House 12, Main Road, Wazar', family: 'Spouse, 2 children' },
  { id: 'm2', name: 'Sunita Deshmukh', photo: ph('indian woman teacher portrait'), occupation: 'School Teacher', education: 'B.Ed', mobile: '+91 98765 11111', mobileVisible: false, address: 'House 4, School Lane, Wazar', family: 'Spouse, 1 child' },
  { id: 'm3', name: 'Dr. Anil Jadhav', photo: ph('indian doctor man portrait'), occupation: 'Doctor', education: 'MBBS', mobile: '+91 90000 22222', mobileVisible: true, address: 'PHC Quarters, Wazar', family: 'Spouse, 3 children' },
  { id: 'm4', name: 'Priya Kulkarni', photo: ph('indian young woman engineer portrait'), occupation: 'Software Engineer', education: 'B.Tech CSE', mobile: '+91 91234 56789', mobileVisible: true, address: 'House 22, Hill View, Wazar', family: 'Parents' },
  { id: 'm5', name: 'Mahadev Shinde', photo: ph('indian elderly man farmer portrait'), occupation: 'Dairy Farmer', education: 'HSC', mobile: '+91 99887 76655', mobileVisible: false, address: 'Dairy Road, Wazar', family: 'Spouse, 4 children' },
  { id: 'm6', name: 'Kavita More', photo: ph('indian woman shopkeeper portrait'), occupation: 'Shop Owner', education: 'B.Com', mobile: '+91 93333 44444', mobileVisible: true, address: 'Market Square, Wazar', family: 'Spouse, 2 children' },
  { id: 'm7', name: 'Suresh Pawar', photo: ph('indian man carpenter portrait'), occupation: 'Carpenter', education: 'ITI', mobile: '+91 95555 66666', mobileVisible: false, address: 'House 9, Craft Lane, Wazar', family: 'Spouse, 1 child' },
  { id: 'm8', name: 'Anjali Gaikwad', photo: ph('indian young woman nurse portrait'), occupation: 'Nurse', education: 'GNM', mobile: '+91 96666 77777', mobileVisible: true, address: 'PHC Road, Wazar', family: 'Parents, sibling' },
]

export const toppers: Topper[] = [
  { id: 't1', name: 'Rohit Patil', photo: ph('indian student boy topper'), percentage: 98.6, institution: 'Wazar High School', year: '2025-26', achievement: 'District rank 1 in SSC board exams', level: 'School' },
  { id: 't2', name: 'Sneha Deshmukh', photo: ph('indian student girl topper'), percentage: 96.2, institution: 'Govt. Junior College', year: '2025-26', achievement: 'State merit list in HSC science', level: 'College' },
  { id: 't3', name: 'Akash More', photo: ph('indian young man student'), percentage: 94.0, institution: 'NIT (via JEE)', year: '2025', achievement: 'Cleared JEE Advanced, AIR 4200', level: 'Competitive' },
  { id: 't4', name: 'Pooja Shinde', photo: ph('indian young woman medical student'), percentage: 95.5, institution: 'Govt. Medical College', year: '2025', achievement: 'NEET qualified, secured MBBS seat', level: 'Competitive' },
  { id: 't5', name: 'Vikram Jadhav', photo: ph('indian student boy smiling'), percentage: 92.8, institution: 'Wazar High School', year: '2024-25', achievement: 'Topper in mathematics olympiad', level: 'School' },
  { id: 't6', name: 'Manisha Kulkarni', photo: ph('indian college girl student'), percentage: 93.4, institution: 'Govt. Junior College', year: '2024-25', achievement: 'Best commerce student award', level: 'College' },
]

export const events: VillageEvent[] = [
  { id: 'e1', title: 'Ganesh Utsav Celebration', category: 'Festival', date: '2026-09-05', location: 'Village Temple Grounds', description: 'Ten days of festivities, aarti, cultural programs and community feast.', image: ph('indian village ganesh festival celebration', 600, 400) },
  { id: 'e2', title: 'Inter-Village Kabaddi Tournament', category: 'Sports', date: '2026-07-12', location: 'Wazar Sports Ground', description: 'Teams from 8 nearby villages compete for the district shield.', image: ph('kabaddi tournament rural india', 600, 400) },
  { id: 'e3', title: 'Folk Dance & Music Evening', category: 'Cultural', date: '2026-08-02', location: 'Community Hall', description: 'Traditional lavani and folk performances by local artists.', image: ph('indian folk dance performance stage', 600, 400) },
  { id: 'e4', title: 'Gram Sabha Quarterly Meeting', category: 'Panchayat', date: '2026-06-29', location: 'Gram Panchayat Office', description: 'Open meeting on water supply, road repairs and welfare schemes.', image: ph('village panchayat meeting india', 600, 400) },
  { id: 'e5', title: 'Annual Harvest Fair', category: 'Festival', date: '2026-11-14', location: 'Market Square', description: 'Celebrating the harvest with stalls, food and a farmers exhibition.', image: ph('indian harvest fair market', 600, 400) },
  { id: 'e6', title: 'Youth Cricket League Finals', category: 'Sports', date: '2026-07-26', location: 'Wazar Sports Ground', description: 'The grand finale of the village summer cricket league.', image: ph('rural cricket match india', 600, 400) },
]

export const articles: Article[] = [
  { id: 'ar1', title: 'Smart Drip Irrigation for Small Farms', category: 'Agriculture', author: 'Krishi Vibhag', date: '2026-06-10', excerpt: 'How low-cost drip systems can save water and boost yields during the dry season.', image: ph('drip irrigation farm field', 600, 400), readMinutes: 6 },
  { id: 'ar2', title: 'Government Schemes Every Farmer Should Know', category: 'Government', author: 'Portal Desk', date: '2026-06-08', excerpt: 'A guide to PM-KISAN, crop insurance and subsidy programs available in 2026.', image: ph('government scheme documents india', 600, 400), readMinutes: 8 },
  { id: 'ar3', title: 'Career Paths After Class 12 Science', category: 'Career', author: 'Career Cell', date: '2026-06-05', excerpt: 'Engineering, medicine, research and more — choosing the right path after HSC.', image: ph('students career guidance classroom', 600, 400), readMinutes: 7 },
  { id: 'ar4', title: 'Preventing Seasonal Fevers in the Monsoon', category: 'Health', author: 'PHC Wazar', date: '2026-06-02', excerpt: 'Simple precautions to keep your family safe from malaria and dengue.', image: ph('health awareness rural clinic', 600, 400), readMinutes: 5 },
  { id: 'ar5', title: 'Using a Smartphone for Mandi Prices', category: 'Technology', author: 'Digital Sathi', date: '2026-05-28', excerpt: 'Apps and websites that show daily crop prices so you sell at the best rate.', image: ph('farmer using smartphone field', 600, 400), readMinutes: 4 },
  { id: 'ar6', title: 'Organic Composting at Home', category: 'Agriculture', author: 'Krishi Vibhag', date: '2026-05-20', excerpt: 'Turn farm and kitchen waste into nutrient-rich compost in six weeks.', image: ph('organic compost farming', 600, 400), readMinutes: 6 },
]

export const books: Book[] = [
  { id: 'b1', title: "Gray's Anatomy for Students", author: 'Richard Drake', category: 'Anatomy', stream: 'MBBS', cover: ph('anatomy medical textbook cover', 300, 400), pages: 1180 },
  { id: 'b2', title: 'Guyton & Hall Physiology', author: 'John Hall', category: 'Physiology', stream: 'MBBS', cover: ph('physiology textbook cover', 300, 400), pages: 1100 },
  { id: 'b3', title: 'Essentials of Pharmacology', author: 'KD Tripathi', category: 'Pharmacology', stream: 'MBBS', cover: ph('pharmacology textbook cover', 300, 400), pages: 1010 },
  { id: 'b4', title: 'Introduction to Computer Science', author: 'CLRS', category: 'Computer Science', stream: 'B.Tech CSE', cover: ph('computer science textbook cover', 300, 400), pages: 860 },
  { id: 'b5', title: 'Data Structures & Algorithms', author: 'Mark A. Weiss', category: 'Data Structures', stream: 'B.Tech CSE', cover: ph('data structures algorithms book cover', 300, 400), pages: 640 },
  { id: 'b6', title: 'Java: The Complete Reference', author: 'Herbert Schildt', category: 'Java', stream: 'B.Tech CSE', cover: ph('java programming book cover', 300, 400), pages: 1248 },
  { id: 'b7', title: 'Operating System Concepts', author: 'Silberschatz', category: 'Operating Systems', stream: 'B.Tech CSE', cover: ph('operating systems book cover', 300, 400), pages: 980 },
  { id: 'b8', title: 'Database System Concepts', author: 'Korth & Sudarshan', category: 'DBMS', stream: 'B.Tech CSE', cover: ph('database dbms textbook cover', 300, 400), pages: 1376 },
  { id: 'b9', title: 'Computer Networking', author: 'Kurose & Ross', category: 'Networking', stream: 'B.Tech CSE', cover: ph('computer networking book cover', 300, 400), pages: 864 },
  { id: 'b10', title: 'Software Engineering', author: 'Ian Sommerville', category: 'Software Engineering', stream: 'B.Tech CSE', cover: ph('software engineering book cover', 300, 400), pages: 816 },
  { id: 'b11', title: 'First Year Anatomy Notes (PDF)', author: 'Wazar Medical Group', category: 'Anatomy', stream: 'Notes', cover: ph('handwritten anatomy notes pdf', 300, 400), pages: 120 },
  { id: 'b12', title: 'DSA Quick Revision Notes (PDF)', author: 'CSE Study Circle', category: 'Data Structures', stream: 'Notes', cover: ph('algorithms revision notes pdf', 300, 400), pages: 84 },
]

export const bookCategories = [
  'Anatomy', 'Physiology', 'Pharmacology', 'Computer Science', 'Data Structures',
  'Java', 'Operating Systems', 'DBMS', 'Networking', 'Software Engineering',
]

export const schools = [
  { name: 'Wazar Zilla Parishad Primary School', type: 'Primary (1-7)', detail: 'Free education, mid-day meal scheme, 240 students.' },
  { name: 'Wazar High School', type: 'Secondary (8-10)', detail: 'SSC board affiliated, science & computer labs.' },
  { name: 'Govt. Junior College, Wazar', type: 'Higher Sec. (11-12)', detail: 'Science, Commerce and Arts streams.' },
  { name: 'Vidya ITI Center', type: 'Vocational', detail: 'Electrician, fitter and welding trades.' },
]

export const scholarships = [
  { name: 'Post-Matric Scholarship', eligibility: 'SC/ST/OBC students after class 10', amount: 'Up to ₹35,000/year' },
  { name: 'Merit-cum-Means Scholarship', eligibility: 'Toppers from low-income families', amount: 'Up to ₹20,000/year' },
  { name: 'Girl Child Education Grant', eligibility: 'Girl students class 8-12', amount: '₹10,000/year' },
]
