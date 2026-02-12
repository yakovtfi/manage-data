function Card({ profile, fallbackImage, onClick }) {
  
 return (

    <div className="profile-card" onClick={onClick}>
      <div className="image-wrapper">
        <img src={profile.imageUrl || fallbackImage} alt={profile.name} />
      </div>
      <div className="card-content">
        <h3>{profile.name}</h3>
        <p className="organization">{profile.organization}</p>
        <p className="status">Status: {profile.status}</p>
        <p className="attacks">Attacks: {profile.attackCount}</p>
        <p className="relation">{profile.relationToIsrael}</p>
      </div>
    </div>

  )
}

export default Card

