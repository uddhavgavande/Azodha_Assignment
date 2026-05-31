import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import authReducer from './slices/authSlice';
import onboardingReducer from './slices/onboardingSlice';

// Direct localStorage storage adapter
const localStorage_storage: any = {
  getItem: (key: string) => {
    try {
      const item = window.localStorage.getItem(key);
      return Promise.resolve(item);
    } catch (e) {
      return Promise.reject(e);
    }
  },
  setItem: (key: string, item: string) => {
    try {
      window.localStorage.setItem(key, item);
      return Promise.resolve();
    } catch (e) {
      return Promise.reject(e);
    }
  },
  removeItem: (key: string) => {
    try {
      window.localStorage.removeItem(key);
      return Promise.resolve();
    } catch (e) {
      return Promise.reject(e);
    }
  },
};

const persistConfig = {
  key: 'root',
  storage: localStorage_storage,
  whitelist: ['auth', 'onboarding'],
};

const rootReducer = {
  auth: authReducer,
  onboarding: onboardingReducer,
};

const persistedReducer = persistReducer(persistConfig, (state: any, action: any) => ({
  auth: authReducer(state?.auth, action),
  onboarding: onboardingReducer(state?.onboarding, action),
}));

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

export { store, type AppDispatch };
