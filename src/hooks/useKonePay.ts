import { useState, useCallback } from 'react';

const KONE_PAY_URL = 'https://pay.codkon.com/';

interface PaystackOptions {
  email: string;
  phone: string;
  amountGHS: number;
  coinPackageName: string;
  onSuccess: (reference: string) => void;
  onClose: () => void;
}

export function useKonePay() {
  const [isProcessing, setIsProcessing] = useState(false);

  const initiatePayment = useCallback(({
    email,
    phone,
    amountGHS,
    coinPackageName,
    onClose
  }: PaystackOptions) => {
    setIsProcessing(true);
    try {
      const params = new URLSearchParams({
        division: 'Kone Kids',
        service: coinPackageName || 'Kone Kids Package',
        amount: String(amountGHS),
        email: email || '',
        phone: phone || '',
        returnUrl: `${window.location.origin}/`
      });

      window.location.assign(`${KONE_PAY_URL}?${params.toString()}`);
    } catch (err) {
      console.error('Kone Pay redirect error:', err);
      setIsProcessing(false);
      alert('Unable to open Kone Pay checkout. Please try again.');
      onClose();
    }
  }, []);

  return { initiatePayment, isProcessing };
}