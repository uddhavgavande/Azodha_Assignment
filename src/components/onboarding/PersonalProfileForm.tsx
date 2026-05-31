import React, { useRef } from 'react';
import { Formik, Form } from 'formik';
import { Input, Button } from '../common';
import { personalProfileSchema } from '../../utils/schemas';
import { FaArrowRight } from 'react-icons/fa';
import type { PersonalProfile } from '../../redux/slices/onboardingSlice';

interface PersonalProfileFormProps {
  initialValues: {
    name: string;
    age: number;
    email: string;
    profilePicture: string;
  };
  onSubmit: (values: any) => void;
}

export const PersonalProfileForm: React.FC<PersonalProfileFormProps> = ({
  initialValues,
  onSubmit,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={personalProfileSchema}
      onSubmit={onSubmit}
    >
      {({ errors, touched, values, handleChange, handleBlur, setFieldValue }) => (
        <Form className="space-y-6">
          <Input
            label="Full Name"
            name="name"
            type="text"
            placeholder="Enter your full name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.name ? errors.name : undefined}
          />

          <Input
            label="Age"
            name="age"
            type="number"
            placeholder="Enter your age"
            value={values.age}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.age ? errors.age : undefined}
            min="18"
            max="120"
          />

          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.email ? errors.email : undefined}
          />

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Profile Picture
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-colors"
            >
              {values.profilePicture ? (
                <div className="space-y-3">
                  <img
                    src={values.profilePicture}
                    alt="Profile"
                    className="w-24 h-24 rounded-full mx-auto object-cover"
                  />
                  <p className="text-sm text-slate-600">Click to change</p>
                </div>
              ) : (
                <div className="text-slate-400">
                  <p className="text-2xl mb-2">📷</p>
                  <p className="text-sm">Click to upload profile picture</p>
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.currentTarget.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    setFieldValue('profilePicture', reader.result);
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
            {touched.profilePicture && errors.profilePicture && (
              <p className="text-danger text-sm mt-1">{errors.profilePicture}</p>
            )}
          </div>

          <Button type="submit" fullWidth size="lg" className="flex items-center justify-center gap-2">
            Continue
            <FaArrowRight size={14} />
          </Button>
        </Form>
      )}
    </Formik>
  );
};
