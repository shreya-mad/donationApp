import React from "react";

const PaymentSuccess = () => {
  const donor = {
    name: "Rahul Sharma",
    email: "",
    phone: "",
    donationType: ""
  };
  const amount = 0;
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.icon}>✓</div>

        <h2 style={styles.title}>Payment Successful</h2>

        <p style={styles.text}>
          Thank you <strong>{donor.name}</strong> for your generous donation 💚
        </p>

        <div style={styles.details}>
          <p><strong>Email:</strong> {donor.email}</p>
          <p><strong>Phone:</strong> {donor.phone}</p>
          <p><strong>Donation Type:</strong> {donor.donationType}</p>
          <p><strong>Amount:</strong> ₹{amount}</p>
        </div>

        <button style={styles.button} onClick={() => window.location.reload()}>
          Donate Again
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f8fafc",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "40px",
    borderRadius: "14px",
    textAlign: "center",
    width: "380px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
  },
  icon: {
    width: "70px",
    height: "70px",
    backgroundColor: "#16a34a",
    color: "#fff",
    borderRadius: "50%",
    fontSize: "36px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 20px"
  },
  title: {
    color: "#16a34a",
    marginBottom: "10px"
  },
  text: {
    color: "#334155",
    fontSize: "15px"
  },
  details: {
    marginTop: "20px",
    textAlign: "left",
    fontSize: "14px",
    color: "#475569"
  },
  button: {
    marginTop: "25px",
    backgroundColor: "#16a34a",
    color: "#fff",
    border: "none",
    padding: "12px",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%",
    fontSize: "15px"
  }
};

export default PaymentSuccess;
