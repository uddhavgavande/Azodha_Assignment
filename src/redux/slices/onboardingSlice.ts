import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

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

const initialState: OnboardingState = {
  currentStep: 1,
  completed: false,
  personalProfile: null,
  favoriteSongs: [],
  paymentInfo: null,
};

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    setPersonalProfile: (state, action: PayloadAction<PersonalProfile>) => {
      state.personalProfile = action.payload;
    },
    setFavoriteSongs: (state, action: PayloadAction<Song[]>) => {
      state.favoriteSongs = action.payload;
    },
    setPaymentInfo: (state, action: PayloadAction<PaymentInfo>) => {
      state.paymentInfo = action.payload;
    },
    nextStep: (state) => {
      if (state.currentStep < 4) {
        state.currentStep += 1;
      }
    },
    previousStep: (state) => {
      if (state.currentStep > 1) {
        state.currentStep -= 1;
      }
    },
    goToStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    completeOnboarding: (state) => {
      state.completed = true;
      state.currentStep = 4;
    },
    resetOnboarding: (state) => {
      state.currentStep = 1;
      state.completed = false;
      state.personalProfile = null;
      state.favoriteSongs = [];
      state.paymentInfo = null;
    },
    restoreOnboarding: (state, action: PayloadAction<OnboardingState>) => {
      return action.payload;
    },
  },
});

export const {
  setPersonalProfile,
  setFavoriteSongs,
  setPaymentInfo,
  nextStep,
  previousStep,
  goToStep,
  completeOnboarding,
  resetOnboarding,
  restoreOnboarding,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;
