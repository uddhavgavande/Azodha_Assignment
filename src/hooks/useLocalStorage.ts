import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AuthState } from '../redux/slices/authSlice';
import type { OnboardingState } from '../redux/slices/onboardingSlice';
import { STORAGE_KEYS } from '../constants';
import { setAuth } from '../redux/slices/authSlice';
import { restoreOnboarding } from '../redux/slices/onboardingSlice';

export const useLocalStorage = () => {
  const dispatch = useDispatch();

  const saveAuthState = (authState: AuthState) => {
    try {
      localStorage.setItem(STORAGE_KEYS.AUTH_STATE, JSON.stringify(authState));
    } catch (err) {
      console.error('Failed to save auth state:', err);
    }
  };

  const saveOnboardingState = (onboardingState: OnboardingState) => {
    try {
      localStorage.setItem(STORAGE_KEYS.ONBOARDING_STATE, JSON.stringify(onboardingState));
    } catch (err) {
      console.error('Failed to save onboarding state:', err);
    }
  };

  const getAuthState = (): AuthState | null => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.AUTH_STATE);
      return stored ? JSON.parse(stored) : null;
    } catch (err) {
      console.error('Failed to get auth state:', err);
      return null;
    }
  };

  const getOnboardingState = (): OnboardingState | null => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ONBOARDING_STATE);
      return stored ? JSON.parse(stored) : null;
    } catch (err) {
      console.error('Failed to get onboarding state:', err);
      return null;
    }
  };

  const clearAuthState = () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.AUTH_STATE);
    } catch (err) {
      console.error('Failed to clear auth state:', err);
    }
  };

  const clearOnboardingState = () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.ONBOARDING_STATE);
    } catch (err) {
      console.error('Failed to clear onboarding state:', err);
    }
  };

  const initializeAppState = () => {
    try {
      const authState = getAuthState();
      if (authState) {
        dispatch(setAuth(authState.user ? authState.user.username : ''));
      }

      const onboardingState = getOnboardingState();
      if (onboardingState) {
        dispatch(restoreOnboarding(onboardingState));
      }
    } catch (err) {
      console.error('Failed to initialize app state:', err);
    }
  };

  return {
    saveAuthState,
    saveOnboardingState,
    getAuthState,
    getOnboardingState,
    clearAuthState,
    clearOnboardingState,
    initializeAppState,
  };
};

export const usePersistOnboarding = () => {
  const dispatch = useDispatch();
  const onboarding = useSelector((state: any) => state.onboarding);
  const { saveOnboardingState } = useLocalStorage();

  useEffect(() => {
    if (onboarding) {
      saveOnboardingState(onboarding);
    }
  }, [onboarding, saveOnboardingState]);
};

export const usePersistAuth = () => {
  const dispatch = useDispatch();
  const auth = useSelector((state: any) => state.auth);
  const { saveAuthState } = useLocalStorage();

  useEffect(() => {
    if (auth) {
      saveAuthState(auth);
    }
  }, [auth, saveAuthState]);
};
