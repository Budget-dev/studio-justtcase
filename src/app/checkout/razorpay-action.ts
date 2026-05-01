
'use server';

import Razorpay from 'razorpay';

/**
 * Server Action to create a Razorpay order.
 * This is used to securely initiate a payment session.
 */
export async function createRazorpayOrder(amount: number) {
  const key_id = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_your_key_id';
  const key_secret = process.env.RAZORPAY_KEY_SECRET || 'your_secret';

  // In production, ensure these are set in your environment variables.
  const razorpay = new Razorpay({
    key_id: key_id,
    key_secret: key_secret,
  });

  const options = {
    amount: Math.round(amount * 100), // amount in the smallest currency unit (paise for INR)
    currency: "INR",
    receipt: `receipt_${Date.now()}`,
  };

  try {
    const order = await razorpay.orders.create(options);
    return { 
      orderId: order.id, 
      amount: order.amount, 
      key: key_id 
    };
  } catch (error) {
    console.error("Razorpay Order Creation Error:", error);
    throw new Error('Could not create payment session. Please try again.');
  }
}
