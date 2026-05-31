export interface LoginCredentials {
  username: string;
  password: string;
}

export interface PersonalProfile {
  name: string;
  age: number;
  email: string;
  profilePicture: string;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
}

export interface PaymentInfo {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
}

export interface OnboardingState {
  currentStep: number;
  completed: boolean;
  personalProfile: PersonalProfile | null;
  favoriteSongs: Song[];
  paymentInfo: PaymentInfo | null;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: {
    username: string;
  } | null;
}
