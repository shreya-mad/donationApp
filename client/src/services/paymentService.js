import axios from "axios";

const handleOrderCreation=async (amount,donor) => {
  console.log(donor);
  try {
    const {data:keyData}=await axios.get("http://localhost:3000/getkey");   
    const {data:orderData}=await axios.post("http://localhost:3000/process-payment",{amount});

    console.log("Order created successfully:", orderData.order);
    console.log("Razorpay Key:", keyData.key);


    const options = {
      key: keyData.key, 
      amount: orderData.order.amount,
      currency: "INR",
      name: "HopeFund",
      description: "Donation Payment",
      order_id: orderData.order.id,
      // handler: async function (response) {
      //   const verifyRes = await fetch(
      //     "http://localhost:3000/verify-payment",
      //     {
      //       method: "POST",
      //       headers: {
      //         "Content-Type": "application/json",
      //       },
      //       body: JSON.stringify(response),
      //     }
      //   );

      //   const data = await verifyRes.json();
      //   console.log("Payment verification response:", data);
      //   if (data.success) {
      //     alert("Payment Successful ❤️");
      //   } else {
      //     alert("Payment verification failed");
      //   }
      // },
       prefill: {
    name: donor.name,
    email: donor.email,
    contact: donor.phone
  },

  // 🔹 Backend reference
  notes: {
    donation_type: donor.donationType
  },
      
      handler: async function (response) {
  try {
    const verifyRes = await axios.post("http://localhost:3000/verify-payment", {
      razorpay_payment_id: response.razorpay_payment_id,
      razorpay_order_id: response.razorpay_order_id,
      razorpay_signature: response.razorpay_signature,
      amount: orderData.order.amount,
      donor
    });

    if (verifyRes.data.success) {
      alert("Payment verified successfully ✅");
    } else {
      alert("Payment verification failed ❌");
    }
  } catch (err) {
    console.error(err);
    alert("Something went wrong");
  }
},

      
      theme: {
        color: "#16a34a",
      },
    };


    const rzp1 = new window.Razorpay(options);
    rzp1.open();


  } catch (error) {
    console.error("Error creating order:", error);
  }
};

export { handleOrderCreation };