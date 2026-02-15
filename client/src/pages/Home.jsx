// import { Link, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import "../style/Home.css";
// import Footer from "../components/Footer";
// import { FaArrowRight } from "react-icons/fa";
// import { handleOrderCreation } from "../services/paymentService"; // Import the payment handler
// import logo from "../assets/logo.png";
// import orphanImg from "../assets/orphan.jpg";
// import dogImg from "../assets/dog.jpg";

// function Home() {
//   const navigate = useNavigate();
//   const [showModal, setShowModal] = useState(false);
//  const [donationType, setDonationType] = useState(null);
// const [selectedAmount, setSelectedAmount] = useState(50);

// const amountOptions = {
//   orphan: [
//     { amount: 100, label: "Nutritious Meals" },
//      { amount: 200, label: "Education Support" },
//     { amount: 500, label: "Safe Place & Care" }
//   ],
//   dog: [
//     { amount: 50, label: "Food Support" },
//     { amount: 100, label: "Vaccination Help" },
//     { amount: 150, label: "Medical Treatment" },
//     { amount: 200, label: "Shelter Support" },
//   ]
// };


//   return (
//   <div className="page-wrapper" >
//     <div className="home-container">

//       {/* NAVBAR */}
//       <div className="navbar">
//         <div className="logo-section">
//           <img src={logo} alt="HopeFund Logo" />
//           <h1>HopeFund</h1>
//         </div>
//       </div>

//       {/* HERO */}
//       <div className="hero-section">

//         <div className="hero-left">
//           <h2>Make a Difference Today</h2>
//           <h3>Your small help can change someone's life</h3>
//           <p>
//             Support orphan children with education and meals,
//             or help stray dogs with food and medical care.
//             Every contribution counts.
//           </p>
//         </div>

//    <div className="hero-right">

//   {/* ORPHAN CARD */}
  
//   <div className="donation-card">
//     <img src={orphanImg} alt="Orphan Children" />

//     <div className="card-content">
//       <div className="card-row">
//         <div className="card-text">
//           <h3>Donate for Orphan Children</h3>
//           <p>Support education, food & shelter</p>
//         </div>

//         <div className="card-actions">
//          <button
//   className="donate-btn"
//   onClick={() => {
//     setDonationType("orphan");
//     setSelectedAmount(100);   // default for orphan
//     setShowModal(true);
//   }}
// >
//   Donate Now
// </button>


//           <FaArrowRight
//             className="arrow-icon"
//             onClick={() => navigate("/donate-orphan")}
//           />
//         </div>

//       </div>
//     </div>
//   </div>


//   {/* DOG CARD */}
//   <div className="donation-card">
//     <img src={dogImg} alt="Stray Dog" />

//     <div className="card-content">
//       <div className="card-row">

//         <div className="card-text">
//           <h3>Donate for Stray Dogs</h3>
//           <p>Help with food & medical treatment</p>
//         </div>

//         <div className="card-actions">
//   <button
//   className="donate-btn"
//   onClick={() => {
//     setDonationType("dog");
//     setSelectedAmount(50);   // default for dog
//     setShowModal(true);
//   }}
// >
//   Donate Now
// </button>



//           <FaArrowRight
//             className="arrow-icon"
//             onClick={() => navigate("/donate-dog")}
//           />
//         </div>

//       </div>
//     </div>
//   </div>

// </div>


//       </div>
      
//     </div>
    
//     <Footer />
//     {showModal && (
//   <div className="modal-overlay">
//     <div className="donation-modal">

//       <h2>
//   {donationType === "orphan"
//     ? "Support Orphan Children"
//     : "Support Stray Dogs"}
// </h2>


// <div className="amount-options">
//   {amountOptions[donationType]?.map((item) => (
//     <button
//       key={item.amount}
//       className={`amount-btn ${
//         selectedAmount == item.amount ? "active-amount" : ""
//       }`}
//       onClick={() => setSelectedAmount(item.amount)}
//     >
//       ₹{item.amount}
//       <span>{item.label}</span>
//     </button>
//   ))}
// </div>



//      <div className="custom-amount">
//   <input
//     type="number"
//     value={selectedAmount}
//     onChange={(e) => setSelectedAmount(e.target.value)}
//     placeholder="Enter custom amount"
//   />
// </div>


//       <div className="modal-actions">
//         <button
//           className="confirm-btn"
//           onClick={() => {
//              handleOrderCreation(selectedAmount);
//             setShowModal(false);
//           }}
//         >
//           Donate ₹{selectedAmount}
//         </button>

//         <button
//           className="cancel-btn"
//           onClick={() => setShowModal(false)}
//         >
//           Cancel
//         </button>
//       </div>

//     </div>
//   </div>
// )}

//   </div>
// );

// }

// export default Home;


import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../style/Home.css";
import Footer from "../components/Footer";
import { FaArrowRight } from "react-icons/fa";
import { handleOrderCreation } from "../services/paymentService";
import logo from "../assets/logo.png";
import orphanImg from "../assets/orphan.jpg";
import dogImg from "../assets/dog.jpg";

function Home() {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [donationType, setDonationType] = useState(null);
  const [selectedAmount, setSelectedAmount] = useState(50);

  // 🔹 DONOR STATE
  const [donor, setDonor] = useState({
    name: "",
    email: "",
    phone: "",
    donationType: ""
  });

  const amountOptions = {
    orphan: [
      { amount: 100, label: "Nutritious Meals" },
      { amount: 200, label: "Education Support" },
      { amount: 500, label: "Safe Place & Care" }
    ],
    dog: [
      { amount: 50, label: "Food Support" },
      { amount: 100, label: "Vaccination Help" },
      { amount: 150, label: "Medical Treatment" },
      { amount: 200, label: "Shelter Support" }
    ]
  };

  return (
    <div className="page-wrapper">
      <div className="home-container">

        {/* NAVBAR */}
        <div className="navbar">
          <div className="logo-section">
            <img src={logo} alt="HopeFund Logo" />
            <h1>HopeFund</h1>
          </div>
        </div>

        {/* HERO */}
        <div className="hero-section">
          <div className="hero-left">
            <h2>Make a Difference Today</h2>
            <h3>Your small help can change someone's life</h3>
            <p>
              Support orphan children or help stray dogs.
              Every contribution counts.
            </p>
          </div>

          <div className="hero-right">

            {/* ORPHAN CARD */}
            <div className="donation-card">
              <img src={orphanImg} alt="Orphan Children" />
              <div className="card-content">
                <div className="card-row">
                  <div className="card-text">
                    <h3>Donate for Orphan Children</h3>
                    <p>Support education, food & shelter</p>
                  </div>

                  <div className="card-actions">
                    <button
                      className="donate-btn"
                      onClick={() => {
                        setDonationType("orphan");
                        setSelectedAmount(100);
                        setDonor({
                          name: "",
                          email: "",
                          phone: "",
                          donationType: "orphan"
                        });
                        setShowModal(true);
                      }}
                    >
                      Donate Now
                    </button>

                    <FaArrowRight
                      className="arrow-icon"
                      onClick={() => navigate("/donate-orphan")}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* DOG CARD */}
            <div className="donation-card">
              <img src={dogImg} alt="Stray Dog" />
              <div className="card-content">
                <div className="card-row">
                  <div className="card-text">
                    <h3>Donate for Stray Dogs</h3>
                    <p>Help with food & medical treatment</p>
                  </div>

                  <div className="card-actions">
                    <button
                      className="donate-btn"
                      onClick={() => {
                        setDonationType("dog");
                        setSelectedAmount(50);
                        setDonor({
                          name: "",
                          email: "",
                          phone: "",
                          donationType: "dog"
                        });
                        setShowModal(true);
                      }}
                    >
                      Donate Now
                    </button>

                    <FaArrowRight
                      className="arrow-icon"
                      onClick={() => navigate("/donate-dog")}
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <Footer />

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="donation-modal">

            <h2>
              {donationType === "orphan"
                ? "Support Orphan Children"
                : "Support Stray Dogs"}
            </h2>

            {/* 🔹 DONOR DETAILS (AMOUNT KE UPAR) */}
            <div className="donor-details">
              <input
                type="text"
                placeholder="Full Name"
                value={donor.name}
                onChange={(e) =>
                  setDonor({ ...donor, name: e.target.value })
                }
              />

              <input
                type="email"
                placeholder="Email"
                value={donor.email}
                onChange={(e) =>
                  setDonor({ ...donor, email: e.target.value })
                }
              />

              <input
                type="tel"
                placeholder="Contact Number"
                value={donor.phone}
                onChange={(e) =>
                  setDonor({ ...donor, phone: e.target.value })
                }
              />

              <input
                type="text"
                value={
                  donor.donationType === "orphan"
                    ? "Orphan Donation"
                    : "Stray Dog Donation"
                }
                readOnly
              />
            </div>

            {/* AMOUNT OPTIONS */}
            <div className="amount-options">
              {amountOptions[donationType]?.map((item) => (
                <button
                  key={item.amount}
                  className={`amount-btn ${
                    selectedAmount == item.amount ? "active-amount" : ""
                  }`}
                  onClick={() => setSelectedAmount(item.amount)}
                >
                  ₹{item.amount}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            {/* CUSTOM AMOUNT */}
            <div className="custom-amount">
              <input
                type="number"
                value={selectedAmount}
                onChange={(e) => setSelectedAmount(e.target.value)}
                placeholder="Enter custom amount"
              />
            </div>

            {/* ACTION BUTTONS */}
            <div className="modal-actions">
              <button
                className="confirm-btn"
                onClick={() => {
                  // ✅ SEND AMOUNT + DONOR OBJECT
                  handleOrderCreation(selectedAmount, donor);
                  setShowModal(false);
                }}
              >
                Donate ₹{selectedAmount}
              </button>

              <button
                className="cancel-btn"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default Home;

