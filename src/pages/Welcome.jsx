import './Welcome.css';
import WelcomeNavbar from '../components/WelcomeNavbar';
import illustration from '../assets/illustration.png'; // Adjust the path as necessary

import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-page-container">
      <WelcomeNavbar />
      <div className="welcome-container">
        <div className="welcome-left">
          <h1>Elevate Your Everyday – Shopez It Today!</h1>
          <p>
            Curated with care, delivered with love. <br />
            Shop easy. Shop Shopez. <br />
          </p>
          <button className="explore-btn" onClick={() => navigate('/sign_in_page')}>
            Explore
          </button>
        </div>
        <div className="welcome-right">
          <img src={illustration} alt="E-Commerce Illustration" />
        </div>
      </div>
    </div>
  );
}
