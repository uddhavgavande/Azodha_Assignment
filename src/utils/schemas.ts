import * as Yup from 'yup';
import { validateCardNumber, validateExpiryDate } from './validators';

// Login Schema
export const loginSchema = Yup.object().shape({
  username: Yup.string()
    .required('Username is required')
    .min(3, 'Username must be at least 3 characters'),
  password: Yup.string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

// Personal Profile Schema
export const personalProfileSchema = Yup.object().shape({
  name: Yup.string()
    .required('Name is required')
    .min(2, 'Name must be at least 2 characters'),
  age: Yup.number()
    .required('Age is required')
    .min(18, 'You must be at least 18 years old')
    .max(120, 'Invalid age'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  profilePicture: Yup.string()
    .required('Profile picture is required'),
});

// Favorite Songs Schema
export const favoriteSongsSchema = Yup.object().shape({
  songs: Yup.array().of(
    Yup.object().shape({
      title: Yup.string()
        .required('Song title is required'),
      artist: Yup.string()
        .required('Artist name is required'),
    })
  ),
});

// Payment Information Schema
export const paymentSchema = Yup.object().shape({
  cardNumber: Yup.string()
    .required('Card number is required')
    .test('valid-card', 'Invalid card number', (value) => {
      return value ? validateCardNumber(value) : false;
    }),
  expiryDate: Yup.string()
    .required('Expiry date is required')
    .matches(/^\d{2}\/\d{2}$/, 'Format must be MM/YY')
    .test('valid-expiry', 'Card has expired', (value) => {
      return value ? validateExpiryDate(value) : false;
    }),
  cvv: Yup.string()
    .required('CVV is required')
    .matches(/^\d{3,4}$/, 'CVV must be 3 or 4 digits'),
  cardholderName: Yup.string()
    .required('Cardholder name is required'),
});
