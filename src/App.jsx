import UserCard from "./components/UserCard";
import "./components/UserCard.css";

function App() {
  return (
    <div className="app-container">
      {/* Left Heading */}
      <div className="left-heading">
        <div className="line"></div>
        <h1>
          USER<br />
          INFO<br />
          CARD
        </h1>
      </div>

      {/* Center Card */}
      <UserCard
        name="Wazba Fatima"
        role="Frontend Developer"
        age={18}
        email="wazbakhan@gmail.com"
        city="Karachi"
        country="Pakistan"
        image="/mypic.jpg"
        github="https://github.com/wazbafatima"
        portfolio="https://wazbaportfolio.netlify.app/"
      />
    </div>
  );
}

export default App;
