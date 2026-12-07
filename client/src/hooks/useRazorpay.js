import { createPaymentOrder, verifyRazorpaySignature } from '../services/paymentService';

const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

export const useRazorpay = () => {
  const initiatePayment = async ({ amount, guestName, guestEmail, guestPhone, onSuccess, onError }) => {
    try {
      const orderData = await createPaymentOrder(amount);
      if (orderData.mockMode) {
        await verifyRazorpaySignature({ mockMode: true });
        return onSuccess({
          razorpayOrderId: orderData.order.id,
          razorpayPaymentId: `pay_mock_${Date.now()}`,
        });
      }

      const loaded = await loadRazorpayScript();
      if (!loaded) throw new Error('Razorpay SDK failed to load.');

      const options = {
        key: orderData.keyId || import.meta.env.VITE_RAZORPAY_KEY,
        amount: orderData.order.amount,
        currency: 'INR',
        name: 'Rehoboth Resort, Malvan',
        description: 'Room Reservation Advance',
        order_id: orderData.order.id,
        prefill: { name: guestName, email: guestEmail, contact: guestPhone },
        theme: { color: '#1B3B2B' },
        handler: async (response) => {
          const verified = await verifyRazorpaySignature(response);
          if (verified.verified) {
            onSuccess({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
            });
          } else {
            onError('Payment verification failed.');
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      onError(err.message || 'Payment initiation failed');
    }
  };

  return { initiatePayment };
};