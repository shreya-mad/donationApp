// import { useState } from "react";
// import "../style/DonateDog.css";
// import { handleOrderCreation } from "../services/paymentService"; // Import the payment handler
// function DonateOrphan() {

//   const [showModal, setShowModal] = useState(false);
//   const [selectedAmount, setSelectedAmount] = useState(100);

//   const amountOptions = [
//      { amount: 100, label: "Nutritious Meals" },
//      { amount: 200, label: "Education Support" },
//     { amount: 500, label: "Safe Place & Care" }
//   ];

//   return (
//     <div className="dog-page">

//       {/* HERO SECTION */}
//       <div className="dog-hero">

//         <div className="dog-left">
//           <h1>Support Orphan Children 👶</h1>

//           <p>
//             Your donation can provide education, nutritious meals,
//             safe shelter and a brighter future to children in need.
//           </p>

//           <div className="dog-services">
//             <div className="service-card">🍲 Daily Nutritious Meals</div>
//             <div className="service-card">📚 School Supplies</div>
//             <div className="service-card">🏠 Safe Shelter & Care</div>
//             <div className="service-card">🎓 Education Support</div>
//           </div>

//           <button
//             className="big-donate-btn"
//             onClick={() => {
//               setSelectedAmount(100);
//               setShowModal(true);
//             }}
//           >
//             ❤️ Donate to Brighten a Child's Future
//           </button>
//         </div>

//         {/* RIGHT SIDE IMAGES */}
//         <div className="dog-right">
//           <img src="https://womensenews.org/wp-content/uploads/2023/12/mother-of-one-thousand-orphans-e1526919345596.jpg" alt="Orphan Child 1" />
//           <img src="https://orphanagehomebenin.wordpress.com/wp-content/uploads/2014/08/privilege.jpg" alt="Orphan Child 2" />
//           <img src="https://www.globalgiving.org/pfil/19583/pict_original.jpg" alt="Orphan Child 3" />
//           <img src="https://sabrangindia.in/sites/default/files/field/image/Orphan_0.jpg" alt="Orphan Child 4" />
//           <img src="https://storage.googleapis.com/wp-static-staging/wp_globalehsan_pillar/upload/img_cache/file-4858-9cfa387a4f89f90ed9a901eb655e8d2a.jpg" alt="Orphan Child 5" />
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

// export default DonateOrphan;


import { useState } from "react";
import "../style/DonateDog.css";
import { handleOrderCreation } from "../services/paymentService";

function DonateOrphan() {

  const [showModal, setShowModal] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState(100);

  // 🔹 DONOR DETAILS STATE
  const [donor, setDonor] = useState({
    name: "",
    email: "",
    phone: "",
    donationType: "orphan"
  });

  const amountOptions = [
    { amount: 100, label: "Nutritious Meals" },
    { amount: 200, label: "Education Support" },
    { amount: 500, label: "Safe Place & Care" }
  ];

  return (
    <div className="dog-page">

      {/* HERO SECTION */}
      <div className="dog-hero">
        <div className="dog-left">
          <h1>Support Orphan Children 👶</h1>

          <p>
            Your donation can provide education, nutritious meals,
            safe shelter and a brighter future to children in need.
          </p>

          <div className="dog-services">
            <div className="service-card">🍲 Daily Nutritious Meals</div>
            <div className="service-card">📚 School Supplies</div>
            <div className="service-card">🏠 Safe Shelter & Care</div>
            <div className="service-card">🎓 Education Support</div>
          </div>

          <button
            className="big-donate-btn"
            onClick={() => {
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
            ❤️ Donate to Brighten a Child's Future
          </button>
        </div>

        {/* RIGHT SIDE IMAGES */}
        <div className="dog-right">
          <img src="https://womensenews.org/wp-content/uploads/2023/12/mother-of-one-thousand-orphans-e1526919345596.jpg" alt="Orphan Child" />
          <img src="https://orphanagehomebenin.wordpress.com/wp-content/uploads/2014/08/privilege.jpg" alt="Orphan Child" />
          <img src="https://www.globalgiving.org/pfil/19583/pict_original.jpg" alt="Orphan Child" />
          <img src="https://sabrangindia.in/sites/default/files/field/image/Orphan_0.jpg" alt="Orphan Child" />
          <img src="https://storage.googleapis.com/wp-static-staging/wp_globalehsan_pillar/upload/img_cache/file-4858-9cfa387a4f89f90ed9a901eb655e8d2a.jpg" alt="Orphan Child" />
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="donation-modal">

            <h2>Support Orphan Children</h2>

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
                value="Orphan Child Donation"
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

export default DonateOrphan;
