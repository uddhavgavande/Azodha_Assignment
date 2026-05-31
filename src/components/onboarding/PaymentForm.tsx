import React from 'react';
import { Formik, Form } from 'formik';
import { Input, Button } from '../common';
import { paymentSchema } from '../../utils/schemas';
import { formatCardNumber, formatExpiryDate } from '../../utils/validators';
interface PaymentFormProps {
  initialValues: {
    cardNumber: string;
    expiryDate: string;
    cvv: string;
    cardholderName: string;
  };
  onSubmit: (values: any) => void;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({
  initialValues,
  onSubmit,
}) => {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={paymentSchema}
      onSubmit={onSubmit}
    >
      {({ errors, touched, values, handleChange, handleBlur, setFieldValue }) => (
        <Form className="space-y-6">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-6 text-white mb-8">
            <p className="text-sm opacity-80 mb-2">Card Number</p>
            <p className="text-2xl font-mono tracking-widest">
              {values.cardNumber ? formatCardNumber(values.cardNumber).padEnd(19, '•') : '•••• •••• •••• ••••'}
            </p>
            <div className="flex justify-between mt-6 text-sm">
              <div>
                <p className="opacity-80">Cardholder Name</p>
                <p className="font-semibold">{values.cardholderName || 'YOUR NAME'}</p>
              </div>
              <div>
                <p className="opacity-80">Expires</p>
                <p className="font-semibold">{values.expiryDate || 'MM/YY'}</p>
              </div>
            </div>
          </div>

          <Input
            label="Card Number"
            name="cardNumber"
            type="text"
            placeholder="Enter card number"
            value={values.cardNumber}
            onChange={(e) => {
              const value = e.target.value.replace(/\s/g, '');
              if (/^\d*$/.test(value) && value.length <= 19) {
                setFieldValue('cardNumber', value);
              }
            }}
            onBlur={handleBlur}
            error={touched.cardNumber ? errors.cardNumber : undefined}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Expiry Date"
              name="expiryDate"
              type="text"
              placeholder="MM/YY"
              value={values.expiryDate}
              onChange={(e) => {
                const formatted = formatExpiryDate(e.target.value);
                setFieldValue('expiryDate', formatted);
              }}
              onBlur={handleBlur}
              error={touched.expiryDate ? errors.expiryDate : undefined}
            />

            <Input
              label="CVV"
              name="cvv"
              type="text"
              placeholder="•••"
              value={values.cvv}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '');
                if (value.length <= 4) {
                  setFieldValue('cvv', value);
                }
              }}
              onBlur={handleBlur}
              error={touched.cvv ? errors.cvv : undefined}
            />
          </div>

          <Input
            label="Cardholder Name"
            name="cardholderName"
            type="text"
            placeholder="Enter name on card"
            value={values.cardholderName}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.cardholderName ? errors.cardholderName : undefined}
          />

          <Button type="submit" fullWidth size="lg">
            Complete Onboarding
          </Button>
        </Form>
      )}
    </Formik>
  );
};
