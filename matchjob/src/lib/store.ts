// Zustand global store for SkillSwipe
// Manages auth state, user data, and app-wide state

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'user' | 'vendor' | 'admin';

export interface UserProfile {
  uid: string;
  name: string;
  email?: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  skills: string[];
  location: string;
  city: string;
  availability: string[];
  trustScore: number;
  verifications: {
    phone: boolean;
    aadhaar: boolean;
    studentId: boolean;
    pan: boolean;
  };
  isVerified: boolean;
  createdAt: string;
}

export interface VendorProfile {
  uid: string;
  businessName: string;
  ownerName: string;
  email?: string;
  phone?: string;
  role: 'vendor';
  avatar?: string;
  category: string;
  description: string;
  location: string;
  city: string;
  trustScore: number;
  totalHires: number;
  verifications: {
    gst: boolean;
    shopLicense: boolean;
    businessEmail: boolean;
  };
  isVerified: boolean;
  scamReports: number;
  createdAt: string;
}

export interface Job {
  id: string;
  vendorId: string;
  vendorName: string;
  vendorAvatar?: string;
  title: string;
  description: string;
  salary: string;
  salaryPeriod: 'day' | 'week' | 'month';
  hours: string;
  location: string;
  city: string;
  distance?: number;
  skills: string[];
  category: string;
  shift: string;
  isVerified: boolean;
  hasRedFlag: boolean;
  redFlagReason?: string;
  trustScore: number;
  applicants: number;
  postedAt: string;
  isActive: boolean;
}

export interface Match {
  id: string;
  userId: string;
  vendorId: string;
  jobId: string;
  jobTitle: string;
  userName: string;
  vendorName: string;
  userAvatar?: string;
  vendorAvatar?: string;
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount: number;
  createdAt: string;
}

export interface Message {
  id: string;
  matchId: string;
  senderId: string;
  text: string;
  timestamp: string;
  isRead: boolean;
}

interface AppState {
  // Auth
  currentUser: UserProfile | VendorProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // UI
  activeTab: string;
  showMatchPopup: boolean;
  newMatch: Match | null;

  // Actions
  setCurrentUser: (user: UserProfile | VendorProfile | null) => void;
  setIsAuthenticated: (val: boolean) => void;
  setIsLoading: (val: boolean) => void;
  setActiveTab: (tab: string) => void;
  setShowMatchPopup: (show: boolean, match?: Match | null) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentUser: null,
      isAuthenticated: false,
      isLoading: true,
      activeTab: 'swipe',
      showMatchPopup: false,
      newMatch: null,

      setCurrentUser: (user) => set({ currentUser: user }),
      setIsAuthenticated: (val) => set({ isAuthenticated: val }),
      setIsLoading: (val) => set({ isLoading: val }),
      setActiveTab: (tab) => set({ activeTab: tab }),
      setShowMatchPopup: (show, match = null) =>
        set({ showMatchPopup: show, newMatch: match }),
      logout: () =>
        set({ currentUser: null, isAuthenticated: false, activeTab: 'swipe' }),
    }),
    {
      name: 'skillswipe-storage',
      partialize: (state) => ({
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

// ─── MOCK DATA ────────────────────────────────────
// Used as demo data when Firebase is not yet configured

export const MOCK_JOBS: Job[] = [
  {
    id: 'job1',
    vendorId: 'v1',
    vendorName: 'Cafe Aroma',
    vendorAvatar: '',
    title: 'Cafe Helper',
    description: 'Help with customer service, coffee preparation, and maintaining cafe cleanliness during morning and evening shifts.',
    salary: '500',
    salaryPeriod: 'day',
    hours: '4 hours',
    location: 'Saheed Nagar',
    city: 'Bhubaneswar',
    distance: 2.1,
    skills: ['Communication', 'Basic English', 'Customer Service'],
    category: 'Hospitality',
    shift: 'Morning / Evening',
    isVerified: true,
    hasRedFlag: false,
    trustScore: 92,
    applicants: 14,
    postedAt: '2h ago',
    isActive: true,
  },
  {
    id: 'job2',
    vendorId: 'v2',
    vendorName: 'TechStart India',
    vendorAvatar: '',
    title: 'Social Media Manager',
    description: 'Manage Instagram and Twitter accounts for our startup. Create content, schedule posts, and engage with followers.',
    salary: '8000',
    salaryPeriod: 'month',
    hours: '3 hours/day',
    location: 'Infocity',
    city: 'Bhubaneswar',
    distance: 4.5,
    skills: ['Instagram', 'Canva', 'Content Writing'],
    category: 'Digital Marketing',
    shift: 'Flexible',
    isVerified: true,
    hasRedFlag: false,
    trustScore: 88,
    applicants: 31,
    postedAt: '5h ago',
    isActive: true,
  },
  {
    id: 'job3',
    vendorId: 'v3',
    vendorName: 'LearnFast Tuitions',
    vendorAvatar: '',
    title: 'Math & Science Tutor',
    description: 'Teach 9th and 10th standard students Math and Science. Minimum 1 year tutoring experience preferred.',
    salary: '300',
    salaryPeriod: 'day',
    hours: '2 hours',
    location: 'Patia',
    city: 'Bhubaneswar',
    distance: 1.8,
    skills: ['Mathematics', 'Science', 'Teaching'],
    category: 'Education',
    shift: 'Evening',
    isVerified: true,
    hasRedFlag: false,
    trustScore: 95,
    applicants: 8,
    postedAt: '1d ago',
    isActive: true,
  },
  {
    id: 'job4',
    vendorId: 'v4',
    vendorName: 'QuickDeliver',
    vendorAvatar: '',
    title: 'Delivery Partner',
    description: 'Deliver food and packages in your neighborhood. Must have a bike or cycle. Earn per delivery.',
    salary: '12000',
    salaryPeriod: 'month',
    hours: '6 hours',
    location: 'Chandrasekharpur',
    city: 'Bhubaneswar',
    distance: 3.2,
    skills: ['Bike Riding', 'Time Management', 'Navigation'],
    category: 'Delivery',
    shift: 'Morning / Afternoon',
    isVerified: true,
    hasRedFlag: false,
    trustScore: 79,
    applicants: 56,
    postedAt: '3d ago',
    isActive: true,
  },
  {
    id: 'job5',
    vendorId: 'v5',
    vendorName: 'PixelCraft Studio',
    vendorAvatar: '',
    title: 'Graphic Design Intern',
    description: 'Work on client projects including logos, banners, and social media creatives. Portfolio required.',
    salary: '5000',
    salaryPeriod: 'month',
    hours: '4 hours',
    location: 'Jaydev Vihar',
    city: 'Bhubaneswar',
    distance: 5.0,
    skills: ['Photoshop', 'Illustrator', 'Canva'],
    category: 'Design',
    shift: 'Morning',
    isVerified: true,
    hasRedFlag: false,
    trustScore: 91,
    applicants: 22,
    postedAt: '6h ago',
    isActive: true,
  },
];

export const MOCK_CANDIDATES = [
  {
    id: 'c1',
    name: 'Raghab Barik',
    avatar: '',
    skills: ['React', 'Canva', 'Video Editing'],
    location: 'Patia',
    city: 'Bhubaneswar',
    availability: 'Evening Shift',
    trustScore: 92,
    rating: 4.8,
    verifications: { phone: true, studentId: true, aadhaar: false },
    bio: 'KIIT student passionate about web development and design. Looking for part-time work in tech or creative fields.',
    experience: '1 year',
    college: 'KIIT University',
    distance: 1.5,
  },
  {
    id: 'c2',
    name: 'Priya Sharma',
    avatar: '',
    skills: ['Communication', 'MS Office', 'Customer Service'],
    location: 'Saheed Nagar',
    city: 'Bhubaneswar',
    availability: 'Morning Shift',
    trustScore: 87,
    rating: 4.6,
    verifications: { phone: true, studentId: true, aadhaar: true },
    bio: 'Commerce graduate looking for admin or customer service roles. Quick learner with excellent communication skills.',
    experience: '6 months',
    college: 'Utkal University',
    distance: 2.8,
  },
  {
    id: 'c3',
    name: 'Amit Kumar',
    avatar: '',
    skills: ['Python', 'Data Entry', 'Excel'],
    location: 'Infocity',
    city: 'Bhubaneswar',
    availability: 'Flexible',
    trustScore: 94,
    rating: 4.9,
    verifications: { phone: true, studentId: true, aadhaar: true },
    bio: 'IT student skilled in Python and data analysis. Open to remote or on-site opportunities.',
    experience: '8 months',
    college: 'NIT Rourkela',
    distance: 6.2,
  },
];

export const MOCK_MATCHES: Match[] = [
  {
    id: 'm1',
    userId: 'u1',
    vendorId: 'v1',
    jobId: 'job1',
    jobTitle: 'Cafe Helper',
    userName: 'Raghab Barik',
    vendorName: 'Cafe Aroma',
    userAvatar: '',
    vendorAvatar: '',
    lastMessage: "Hi! I saw your profile and I'm interested. Can we schedule a call?",
    lastMessageTime: '2m ago',
    unreadCount: 2,
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'm2',
    userId: 'u1',
    vendorId: 'v2',
    jobId: 'job2',
    jobTitle: 'Social Media Manager',
    userName: 'Raghab Barik',
    vendorName: 'TechStart India',
    userAvatar: '',
    vendorAvatar: '',
    lastMessage: 'Can you share your portfolio?',
    lastMessageTime: '1h ago',
    unreadCount: 0,
    createdAt: '2024-01-14T15:30:00Z',
  },
];
