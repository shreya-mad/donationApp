// import { useState } from "react";
// import "../style/DonateDog.css";
// import { handleOrderCreation } from "../services/paymentService"; // Import the payment handler

// function DonateDog() {

//   const [showModal, setShowModal] = useState(false);
//   const [selectedAmount, setSelectedAmount] = useState(50);

//   const amountOptions = [
//     { amount: 50, label: "Food Support" },
//     { amount: 100, label: "Vaccination Help" },
//     { amount: 150, label: "Medical Treatment" },
//     { amount: 200, label: "Shelter Support" },
//   ];

//   return (
//     <div className="dog-page">

//       {/* HERO SECTION */}
//       <div className="dog-hero">
//         <div className="dog-left">
//           <h1>Support Stray Dogs 🐶</h1>
//           <p>
//             Your small donation can provide food, shelter and life-saving
//             medical treatment to homeless dogs.
//           </p>

//           <div className="dog-services">
//             <div className="service-card">🐶 Daily Food Supply</div>
//             <div className="service-card">💉 Vaccination Support</div>
//             <div className="service-card">🏠 Shelter Support</div>
//             <div className="service-card">🏥 Medical Treatment</div>
//           </div>

//           <button
//             className="big-donate-btn"
//             onClick={() => {
//               setSelectedAmount(50);
//               setShowModal(true);
//             }}
//           >
//             ❤️ Donate to Save Lives
//           </button>
//         </div>

//         {/* IMAGE SECTION */}
//         <div className="dog-right">
//           <img src='https://imgs.etvbharat.com/etvbharat/prod-images/15-01-2026/hr-kar-01-dogs-care-pkg-7204690mp4_15012026093217_1501f_1768449737_678.jpg' alt="Dog 1" />
//           <img src='https://res.cloudinary.com/jerrick/image/upload/d_642250b563292b35f27461a7.png,f_jpg,fl_progressive,q_auto,w_1024/63317644165cb7001e449c7c.jpg' alt="Dog 1" />
//           <img src='https://www.idausa.org/assets/files/sanctuaries/ida-india/idaindiahappysinghdogextra121919.jpg' alt="Dog 2" />
//           <img src='https://cimages.milaap.org/milaap/image/upload/c_fill,g_faces,h_315,w_420/v1597122317/production/images/campaign/201180/1555312274-GettyImages-1135525144_bn7rdr_1597122320.jpg' alt="Dog 2" />
//           <img src='https://static.toiimg.com/thumb/msid-125951105,width-1280,height-720,resizemode-72/125951105.jpg' alt="Dog 1" />
//         </div>
//       </div>

//       {/* MODAL */}
//       {showModal && (
//         <div className="modal-overlay">
//           <div className="donation-modal">

//             <h2>Select Donation Amount</h2>

//             <div className="amount-options">
//               {amountOptions.map((item) => (
//                 <button
//                   key={item.amount}
//                   className={`amount-btn ${
//                     selectedAmount == item.amount ? "active-amount" : ""
//                   }`}
//                   onClick={() => setSelectedAmount(item.amount)}
//                 >
//                   ₹{item.amount}
//                   <span>{item.label}</span>
//                 </button>
//               ))}
//             </div>

//             <div className="custom-amount">
//               <input
//                 type="number"
//                 value={selectedAmount}
//                 onChange={(e) => setSelectedAmount(e.target.value)}
//                 placeholder="Enter custom amount"
//               />
//             </div>

//             <div className="modal-actions">
//               <button
//                 className="confirm-btn"
//                 onClick={() => {
//                    handleOrderCreation(selectedAmount);
//                   setShowModal(false);
//                 }}
//               >
//                 Donate ₹{selectedAmount}
//               </button>

//               <button
//                 className="cancel-btn"
//                 onClick={() => setShowModal(false)}
//               >
//                 Cancel
//               </button>
//             </div>

//           </div>
//         </div>
//       )}

//     </div>
//   );
// }

// export default DonateDog;



import { useState } from "react";
import "../style/DonateDog.css";
import { handleOrderCreation } from "../services/paymentService";

function DonateDog() {
  const [showModal, setShowModal] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState(50);

  // 🔹 DONOR DETAILS STATE
  const [donor, setDonor] = useState({
    name: "",
    email: "",
    phone: "",
    donationType: "dog"
  });

  const amountOptions = [
    { amount: 50, label: "Food Support" },
    { amount: 100, label: "Vaccination Help" },
    { amount: 150, label: "Medical Treatment" },
    { amount: 200, label: "Shelter Support" }
  ];

  return (
    <div className="dog-page">

      {/* HERO SECTION */}
      <div className="dog-hero">
        <div className="dog-left">
          <h1>Support Stray Dogs 🐶</h1>
          <p>
            Your small donation can provide food, shelter and life-saving
            medical treatment to homeless dogs.
          </p>

          <div className="dog-services">
            <div className="service-card">🐶 Daily Food Supply</div>
            <div className="service-card">💉 Vaccination Support</div>
            <div className="service-card">🏠 Shelter Support</div>
            <div className="service-card">🏥 Medical Treatment</div>
          </div>

          <button
            className="big-donate-btn"
            onClick={() => {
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
            ❤️ Donate to Save Lives
          </button>
        </div>

        {/* IMAGE SECTION */}
        <div className="dog-right">
          <img src="https://imgs.etvbharat.com/etvbharat/prod-images/15-01-2026/hr-kar-01-dogs-care-pkg-7204690mp4_15012026093217_1501f_1768449737_678.jpg" alt="Dog" />
          <img src="https://res.cloudinary.com/jerrick/image/upload/d_642250b563292b35f27461a7.png,f_jpg,fl_progressive,q_auto,w_1024/63317644165cb7001e449c7c.jpg" alt="Dog" />
          <img src="https://www.idausa.org/assets/files/sanctuaries/ida-india/idaindiahappysinghdogextra121919.jpg" alt="Dog" />
          <img src="https://cimages.milaap.org/milaap/image/upload/c_fill,g_faces,h_315,w_420/v1597122317/production/images/campaign/201180/1555312274-GettyImages-1135525144_bn7rdr_1597122320.jpg" alt="Dog" />
          <img src="https://static.toiimg.com/thumb/msid-125951105,width-1280,height-720,resizemode-72/125951105.jpg" alt="Dog" />
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="donation-modal">

            <h2>Support Stray Dogs</h2>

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
                value="Stray Dog Donation"
                readOnly
              />
            </div>

            {/* AMOUNT OPTIONS */}
            <div className="amount-options">
              {amountOptions.map((item) => (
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

            {/* ACTIONS */}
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

export default DonateDog;
