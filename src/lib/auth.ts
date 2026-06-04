// Mock Authentication Service for PAEC 360 Tour
// Ready for future Supabase integration

export type AccountType = 'school' | 'individual';

export interface User {
  id: string;
  email: string;
  name: string;
  accountType: AccountType;
  isActive: boolean;
  licenseExpired: boolean;
  schoolName?: string;
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Demo accounts for prototype
const DEMO_ACCOUNTS: { email: string; password: string; user: User }[] = [
  {
    email: 'tour1@school.edu',
    password: 'demo123',
    user: {
      id: 'school-demo-001',
      email: 'tour1@school.edu',
      name: 'Demo School User',
      accountType: 'school',
      isActive: true,
      licenseExpired: false,
      schoolName: 'Science Academy High School',
      createdAt: new Date('2024-01-15'),
    },
  },
  {
    email: 'demo@individual.com',
    password: 'demo123',
    user: {
      id: 'individual-demo-001',
      email: 'demo@individual.com',
      name: 'Demo Individual',
      accountType: 'individual',
      isActive: true,
      licenseExpired: false,
      createdAt: new Date('2024-02-20'),
    },
  },
];

// Storage key for session
const AUTH_STORAGE_KEY = 'paec_360_auth';

// Get current auth state from storage
export function getAuthState(): AuthState {
  if (typeof window === 'undefined') {
    return { user: null, isAuthenticated: false, isLoading: true };
  }

  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      const user = JSON.parse(stored) as User;
      return { user, isAuthenticated: true, isLoading: false };
    }
  } catch (error) {
    console.error('Error reading auth state:', error);
  }

  return { user: null, isAuthenticated: false, isLoading: false };
}

// Login function
export async function login(email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const account = DEMO_ACCOUNTS.find(
    acc => acc.email.toLowerCase() === email.toLowerCase() && acc.password === password
  );

  if (!account) {
    return { success: false, error: 'Invalid email or password' };
  }

  if (!account.user.isActive) {
    return { success: false, error: 'Account is not active. Please contact support.' };
  }

  if (account.user.licenseExpired) {
    return { success: false, error: 'License expired. Please renew your subscription.' };
  }

  // Store user in localStorage
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(account.user));

  return { success: true, user: account.user };
}

// Logout function
export async function logout(): Promise<void> {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }
}

// Check if user is authenticated
export function isAuthenticated(): boolean {
  return getAuthState().isAuthenticated;
}

// Get current user
export function getCurrentUser(): User | null {
  return getAuthState().user;
}

// School registration (mock - returns pending status)
export interface SchoolRegistration {
  schoolName: string;
  schoolType: string;
  address: string;
  city: string;
  province: string;
  website?: string;
  estimatedUsers: number;
  requestedDevices: number;
  representativeName: string;
  representativePosition: string;
  representativeEmail: string;
  contactNumber: string;
  accessRequirements: string[];
  email: string;
  password: string;
}

export async function registerSchool(data: SchoolRegistration): Promise<{ success: boolean; error?: string }> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1200));

  // In production, this would submit to Supabase for admin review
  console.log('School registration submitted:', data);

  return { success: true };
}

// Individual registration (mock - creates pending account)
export interface IndividualRegistration {
  fullName: string;
  email: string;
  contactNumber: string;
  userType?: string;
  password: string;
}

export async function registerIndividual(data: IndividualRegistration): Promise<{ success: boolean; error?: string }> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Check if email already exists
  const exists = DEMO_ACCOUNTS.some(acc => acc.email.toLowerCase() === data.email.toLowerCase());
  if (exists) {
    return { success: false, error: 'An account with this email already exists.' };
  }

  // In production, this would create account in Supabase with email verification
  console.log('Individual registration submitted:', data);

  return { success: true };
}
