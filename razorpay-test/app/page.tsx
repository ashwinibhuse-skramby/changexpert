"use client"
import axios from 'axios';
import { useEffect } from 'react';

export default function Home() {
  
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handlePayment = async () => {
    let token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJTVDAwMDAwMDAwMDEiLCJyb2xlIjoic3R1ZGVudCIsImVtYWlsIjoidml0a2FyQGdtYWlsLmNvbSIsImlhdCI6MTc1MDQ4OTk0MiwiZXhwIjoxNzUxMDk0NzQyfQ.vlMc9woE-Zp6j5P83zI-6i5PYtkduqgX7QX6kzg_K_E'
    let orderAmount = {
      "amount": 40000,
      "currency": "INR",
      "receipt": "cBatch:CB0000000001-cFee:CF0000000002" // length should be less than 40 characters
    }
    let config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
    const res = await axios.post('http://127.0.0.1:5000/api/razorpay/create-order', orderAmount, config);
    console.log(res.data.data)
    const { id: order_id, amount, currency } = res.data.data.razorpayOrder;

    const options: any = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount,
      currency,
      name: "Demo Payment",
      description: "Test Transaction",
      order_id,
      handler: function (response: any) {
        alert("Payment successful!");
        console.log(response);
        // Call /api/verify-payment here (optional)
      },
      prefill: {
        name: "Yogesh Vitkar",
        email: "vitkaryogesh@gmail.com",
        contact: "9022824877",
      },
      theme: {
        color: "#3399cc"
      }
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  return (
    <>
      <main style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>
        <button onClick={handlePayment} style={{ fontSize: '20px', padding: '10px 30px' }}>
          Pay Now ₹500
        </button>
      </main>
    </>
  );
}
