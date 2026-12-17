const U = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const BRAND = {
  name: 'EDVANTA',
  tagline: 'Learn Without Limits',
  description: "India's premier online learning platform. Expert-led, career-focused, globally recognised.",
}

export const COURSES = [
  {
    id: 1, title: 'Full-Stack Web Development', category: 'Technology', level: 'Beginner to Advanced',
    duration: '6 Months', students: 12400, rating: 4.9, reviews: 1850,
    price: 29999, originalPrice: 59999,
    instructor: 'Prof. Aryan Singh', instructorRole: 'Ex-Google Engineer',
    badge: 'Bestseller',
    topics: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'AWS Deployment'],
    description: 'Master full-stack development from zero to job-ready. Build 15 real projects, including an e-commerce platform and a social network.',
    certificate: true,
    image: U('1587620962725-abab7fe55159'),
  },
  {
    id: 2, title: 'Data Science & Machine Learning', category: 'Technology', level: 'Intermediate',
    duration: '8 Months', students: 9800, rating: 4.8, reviews: 1240,
    price: 39999, originalPrice: 79999,
    instructor: 'Dr. Meera Pillai', instructorRole: 'AI Researcher, IIT Madras',
    badge: 'Hot',
    topics: ['Python', 'Pandas', 'TensorFlow', 'Deep Learning', 'NLP', 'MLOps'],
    description: 'From Python basics to deploying production ML models. Includes real-world datasets and a capstone project with industry mentors.',
    certificate: true,
    image: U('1551288049-bebda4e38f71'),
  },
  {
    id: 3, title: 'MBA Business Fundamentals', category: 'Business', level: 'Beginner',
    duration: '4 Months', students: 7600, rating: 4.7, reviews: 920,
    price: 24999, originalPrice: 49999,
    instructor: 'Prof. Kavitha Rao', instructorRole: 'IIM Ahmedabad Faculty',
    badge: null,
    topics: ['Strategy', 'Finance', 'Marketing', 'Operations', 'Leadership', 'Entrepreneurship'],
    description: 'An MBA-level curriculum condensed into 16 intensive modules. Perfect for professionals looking to accelerate their careers.',
    certificate: true,
    image: U('1552664730-d307ca884978'),
  },
  {
    id: 4, title: 'UI/UX Design Masterclass', category: 'Design', level: 'Beginner to Intermediate',
    duration: '3 Months', students: 8200, rating: 4.9, reviews: 1100,
    price: 19999, originalPrice: 39999,
    instructor: 'Riya Sharma', instructorRole: 'Sr. Designer, Zomato',
    badge: 'New',
    topics: ['Figma', 'Design Systems', 'User Research', 'Prototyping', 'Motion Design', 'Portfolio'],
    description: 'Design beautiful, user-centric products with Figma. Build a job-ready portfolio of 8 case studies.',
    certificate: true,
    image: U('1561070791-2526d30994b5'),
  },
  {
    id: 5, title: 'Digital Marketing Pro', category: 'Marketing', level: 'Beginner',
    duration: '3 Months', students: 11000, rating: 4.6, reviews: 1540,
    price: 14999, originalPrice: 29999,
    instructor: 'Nikhil Jain', instructorRole: 'CMO, StartupX',
    badge: null,
    topics: ['SEO', 'Google Ads', 'Meta Ads', 'Content Strategy', 'Analytics', 'Email Marketing'],
    description: 'Master every digital marketing channel. Run live campaigns and get certified by Google, Meta and HubSpot.',
    certificate: true,
    image: U('1432888622747-4eb9a8f5c56e'),
  },
  {
    id: 6, title: 'Chartered Financial Analyst Prep', category: 'Finance', level: 'Advanced',
    duration: '5 Months', students: 4200, rating: 4.9, reviews: 680,
    price: 44999, originalPrice: 89999,
    instructor: 'CA Suresh Kumar', instructorRole: 'CFA Charterholder, 22 Yrs',
    badge: 'Premium',
    topics: ['Ethics', 'Portfolio Theory', 'Equity Analysis', 'Fixed Income', 'Derivatives', 'Alt. Investments'],
    description: 'Comprehensive CFA Level I & II preparation. 500+ hours of content, mock exams and 1-on-1 mentorship.',
    certificate: false,
    image: U('1444653614773-995cb1ef9efa'),
  },
]

export const CATEGORIES = ['All', 'Technology', 'Business', 'Design', 'Marketing', 'Finance']

export const FACULTY = [
  { name: 'Prof. Aryan Singh', role: 'Full-Stack & Cloud', bio: 'Ex-Google Senior Engineer. 12 years of industry experience building products at scale.', students: 12400, image: U('1568602471122-9b0e1e9c3c82', 400) },
  { name: 'Dr. Meera Pillai', role: 'AI & Data Science', bio: 'PhD in Machine Learning from IIT Madras. 60+ research publications in top AI conferences.', students: 9800, image: U('1551836022-deb4988cc6c0', 400) },
  { name: 'Prof. Kavitha Rao', role: 'Business Strategy', bio: 'IIM Ahmedabad faculty member with 15 years of consulting experience across Fortune 500 companies.', students: 7600, image: U('1573496799652-408c2ac9fe98', 400) },
  { name: 'Riya Sharma', role: 'UI/UX Design', bio: "Senior Product Designer at Zomato. Pioneer of India's Design Education movement.", students: 8200, image: U('1594744803329-e58b31de8bf5', 400) },
]
