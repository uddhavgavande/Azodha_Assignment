import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { LoginForm } from '../../components/auth/LoginForm';
import { Card } from '../../components/common';
import { setAuth } from '../../redux/slices/authSlice';
import { useToast } from '../../hooks/useToast';
import { VALID_USERNAME, VALID_PASSWORD } from '../../constants';
import { motion } from 'framer-motion';

export const Auth: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { success, error: showError } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (values: { username: string; password: string }) => {
    setIsLoading(true);

    setTimeout(() => {
      if (values.username === VALID_USERNAME && values.password === VALID_PASSWORD) {
        dispatch(setAuth(values.username));
        success('Login successful! Redirecting to onboarding...');
        navigate('/onboarding');
      } else {
        showError('Invalid credentials. Please check your email for login information.');
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="text-center">
          <div className="mb-8">
            <motion.div
              className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              Onboarding
            </motion.div>
            <p className="text-slate-600 mt-2">Sign in to get started</p>
          </div>

          <LoginForm
            onSubmit={handleLogin}
            isLoading={isLoading}
          />
        </Card>
      </motion.div>
    </div>
  );
};
