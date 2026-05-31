import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { PersonalProfileForm } from '../../components/onboarding/PersonalProfileForm';
import { FavoriteSongsForm } from '../../components/onboarding/FavoriteSongsForm';
import { PaymentForm } from '../../components/onboarding/PaymentForm';
import { Card, StepIndicator, Button } from '../../components/common';
import {
  setPersonalProfile,
  setFavoriteSongs,
  setPaymentInfo,
  nextStep,
  previousStep,
  completeOnboarding,
} from '../../redux/slices/onboardingSlice';
import { ONBOARDING_STEPS, STEP_LABELS } from '../../constants';
import { motion } from 'framer-motion';
import { FaArrowLeft } from 'react-icons/fa';
import type { PersonalProfile, Song, PaymentInfo } from '../../redux/slices/onboardingSlice';

export const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentStep, completed, personalProfile, favoriteSongs, paymentInfo } = useSelector(
    (state: any) => state.onboarding
  );

  useEffect(() => {
    if (currentStep === ONBOARDING_STEPS.SUCCESS) {
      const timer = setTimeout(() => {
        navigate('/home');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentStep, navigate]);

  const handlePersonalProfile = (values: PersonalProfile) => {
    dispatch(setPersonalProfile(values));
    dispatch(nextStep());
  };

  const handleFavoriteSongs = (values: { songs: Song[] }) => {
    dispatch(setFavoriteSongs(values.songs));
    dispatch(nextStep());
  };

  const handlePayment = (values: PaymentInfo) => {
    dispatch(setPaymentInfo(values));
    dispatch(completeOnboarding());
  };

  const handleBack = () => {
    dispatch(previousStep());
  };

  const stepLabels = Object.values(STEP_LABELS);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 py-12">
      <motion.div
        className="max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="group relative overflow-hidden rounded-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-indigo-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-300 pointer-events-none"></div>
          <Card className="relative group-hover:shadow-2xl transition-all duration-300">
            <div className="mb-8">
              <StepIndicator
                currentStep={currentStep}
                totalSteps={4}
                stepLabels={stepLabels}
              />
            </div>

            <div className="mt-10 min-h-[400px]">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {currentStep === ONBOARDING_STEPS.PERSONAL_PROFILE && (
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Personal Profile</h2>
                    <PersonalProfileForm
                      initialValues={
                        personalProfile || {
                          name: '',
                          age: 18,
                          email: '',
                          profilePicture: '',
                        }
                      }
                      onSubmit={handlePersonalProfile}
                    />
                  </div>
                )}

                {currentStep === ONBOARDING_STEPS.FAVORITE_SONGS && (
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Favorite Songs</h2>
                    <FavoriteSongsForm
                      initialValues={{
                        songs: favoriteSongs.length > 0 ? favoriteSongs : [{ id: '1', title: '', artist: '' }],
                      }}
                      onSubmit={handleFavoriteSongs}
                    />
                  </div>
                )}

                {currentStep === ONBOARDING_STEPS.PAYMENT_INFO && (
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Payment Information</h2>
                    <PaymentForm
                      initialValues={
                        paymentInfo || {
                          cardNumber: '',
                          expiryDate: '',
                          cvv: '',
                          cardholderName: '',
                        }
                      }
                      onSubmit={handlePayment}
                    />
                  </div>
                )}

                {currentStep === ONBOARDING_STEPS.SUCCESS && (
                  <div className="text-center py-16">
                    <motion.div
                      className="text-7xl mb-8"
                      animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      ✨
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <h2 className="text-4xl font-bold text-slate-900 mb-3">Congratulations! 🎉</h2>
                      <p className="text-lg text-slate-600 mb-6">
                        Your onboarding is complete!
                      </p>
                      <p className="text-slate-500 mb-8">
                        Redirecting to home page in a moment...
                      </p>
                      <motion.div
                        className="flex justify-center gap-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                      >
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                      </motion.div>
                    </motion.div>
                  </div>
                )}
              </motion.div>
            </div>

            {currentStep < ONBOARDING_STEPS.SUCCESS && (
              <div className="mt-8 flex gap-4 justify-between border-t border-slate-200 pt-6">
                <Button
                  onClick={handleBack}
                  variant="secondary"
                  disabled={currentStep === 1}
                  className="flex items-center gap-2"
                >
                  <FaArrowLeft size={14} />
                  Back
                </Button>
                <div className="text-sm text-slate-600">
                  Step {currentStep} of 3
                </div>
              </div>
            )}
          </Card>
        </div>
      </motion.div>
    </div>
  );
};
