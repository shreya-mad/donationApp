import { useNavigate } from "react-router-dom";

function DonationCard({ title, description, link }) {
  const navigate = useNavigate();

  return (
    <div className="donation-card" onClick={() => navigate(link)}>
      <h3>{title}</h3>
      <p>{description}</p>
      <button>Donate Now</button>
    </div>
  );
}

export default DonationCard;
