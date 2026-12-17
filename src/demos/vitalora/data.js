const U = (id, w = 600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const BRAND = {
  name: 'VITALORA',
  tagline: 'Your Health, Expertly Guided',
  phone: '+91 1800 123 4567',
  email: 'care@vitalora.demo',
  address: '14 Wellness Avenue, Nungambakkam, Chennai 600 006',
}

export const SERVICES = [
  { id: 1, name: 'General Medicine', icon: '🩺', description: 'Comprehensive primary care for adults and families. Annual health check-ups, chronic disease management and preventive care.', slots: 24 },
  { id: 2, name: 'Cardiology', icon: '❤️', description: 'Advanced cardiac diagnostics, interventional cardiology and heart failure management by internationally trained specialists.', slots: 12 },
  { id: 3, name: 'Neurology', icon: '🧠', description: 'Expert diagnosis and treatment of neurological conditions including stroke, epilepsy, migraine and movement disorders.', slots: 8 },
  { id: 4, name: 'Orthopaedics', icon: '🦴', description: 'Joint replacement, sports injury, spine surgery and minimally invasive procedures by orthopaedic specialists.', slots: 16 },
  { id: 5, name: 'Dermatology', icon: '✨', description: 'Medical and aesthetic dermatology — skin disorders, cosmetic treatments and advanced laser therapies.', slots: 20 },
  { id: 6, name: 'Oncology', icon: '🔬', description: 'Multi-disciplinary cancer care with the latest chemotherapy, immunotherapy and targeted therapy protocols.', slots: 6 },
]

export const DOCTORS = [
  {
    id: 1, name: 'Dr. Ramesh Subramaniam', speciality: 'Cardiology', experience: '24 Years',
    education: 'MBBS, MD (Cardiology), FACC — AIIMS Delhi, Johns Hopkins Hospital',
    rating: 4.9, reviews: 312, nextSlot: 'Today 3:30 PM',
    bio: "India's foremost interventional cardiologist. Pioneer of robotic cardiac surgery at the National Heart Institute. Published 80+ research papers.",
    languages: ['Tamil', 'English', 'Hindi'],
    image: U('1612349317150-e413f6a5b16d'),
  },
  {
    id: 2, name: 'Dr. Anita Krishnan', speciality: 'Neurology', experience: '18 Years',
    education: 'MBBS, DM (Neurology) — Madras Medical College, Stanford Medical Center',
    rating: 4.8, reviews: 198, nextSlot: 'Tomorrow 10:00 AM',
    bio: 'Leading neurologist specialising in stroke management and epilepsy. Director of the Vitalora Neuroscience Centre.',
    languages: ['Tamil', 'English'],
    image: U('1559839734-2b71ea197ec2'),
  },
  {
    id: 3, name: 'Dr. Vikram Patel', speciality: 'Orthopaedics', experience: '20 Years',
    education: 'MBBS, MS (Orthopaedics), Fellowship — JIPMER, Mayo Clinic',
    rating: 4.9, reviews: 256, nextSlot: 'Today 5:00 PM',
    bio: 'Renowned joint replacement and spine surgeon. First in Tamil Nadu to perform robotic knee replacement surgery.',
    languages: ['Tamil', 'English', 'Gujarati'],
    image: U('1622253692010-333f2da6031d'),
  },
  {
    id: 4, name: 'Dr. Preethi Nair', speciality: 'Dermatology', experience: '12 Years',
    education: 'MBBS, MD (Dermatology) — AIIMS Bangalore, Harvard Dermatology',
    rating: 4.7, reviews: 445, nextSlot: 'Today 2:00 PM',
    bio: 'Award-winning dermatologist combining advanced clinical dermatology with the latest aesthetic treatments.',
    languages: ['Tamil', 'English', 'Malayalam'],
    image: U('1573496799652-408c2ac9fe98'),
  },
]

export const TIMESLOTS_AM = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30']
export const TIMESLOTS_PM = ['14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00']
