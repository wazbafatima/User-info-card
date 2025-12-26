import "./UserCard.css";

function UserCard({
  name,
  role,
  age,
  email,
  city,
  country,
  image,
  github,
  portfolio,
}) {
  return (
    <div className="card animate-card">
      {/* Left side - Image */}
      <div className="card-left">
        <img src={image} alt="Profile" className="avatar" />
      </div>

      {/* Right side - Content */}
      <div className="card-right">
        <h2 className="name">{name}</h2>
        <p className="role">{role}</p>
        <p className="location">
          {city}, {country}
        </p>

        <div className="info">
          <p><strong>Age:</strong> {age}</p>
          <p><strong>Email:</strong> {email}</p>
        </div>

        <div className="links">
          <a href={github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={portfolio} target="_blank" rel="noopener noreferrer">
            Portfolio
          </a>
        </div>

        <div className="stars">★★★★★</div>
      </div>
    </div>
  );
}

export default UserCard;
