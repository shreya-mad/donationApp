import { useState } from "react";

function AmountSelector() {
  const [amount, setAmount] = useState(100);

  const amounts = [50, 100, 200, 500, 1000];

  return (
    <div className="amount-container">
      <h3>Select Donation Amount</h3>

      <div className="amount-buttons">
        {amounts.map((amt) => (
          <button
            key={amt}
            className={amount === amt ? "active" : ""}
            onClick={() => setAmount(amt)}
          >
            ₹{amt}
          </button>
        ))}
      </div>

      <input
        type="number"
        placeholder="Custom Amount"
        onChange={(e) => setAmount(e.target.value)}
      />

      <button className="pay-btn">
        Donate ₹{amount}
      </button>
    </div>
  );
}

export default AmountSelector;
