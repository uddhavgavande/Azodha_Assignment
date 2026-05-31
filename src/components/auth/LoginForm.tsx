import React from 'react';
import { Formik, Form } from 'formik';
import { Input, Button } from '../common';
import { loginSchema } from '../../utils/schemas';
import { FaSignInAlt } from 'react-icons/fa';

interface LoginFormProps {
  onSubmit: (values: { username: string; password: string }) => void;
  isLoading?: boolean;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, isLoading = false }) => {
  return (
    <Formik
      initialValues={{ username: '', password: '' }}
      validationSchema={loginSchema}
      onSubmit={onSubmit}
    >
      {({ errors, touched, values, handleChange, handleBlur }) => (
        <Form className="space-y-6">
          <Input
            label="Username"
            name="username"
            type="text"
            placeholder="Enter your username"
            value={values.username}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.username ? errors.username : undefined}
          />

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.password ? errors.password : undefined}
          />

          <Button
            type="submit"
            fullWidth
            size="lg"
            isLoading={isLoading}
            className="mt-8 flex items-center justify-center gap-2"
          >
            <FaSignInAlt size={14} />
            Sign In
          </Button>
        </Form>
      )}
    </Formik>
  );
};
