function MostDangerous({ threatProfile, fallbackImage }) {
  if (!threatProfile) return null

  
  return (
    <section className="most-dangerous">
      <hr />
      <h2>Most Dangerous Terrorist</h2>
      <div
        className="profile-card "
       
      >
        <hr />
        <div className="image-wrapper">
          <img
            src={threatProfile.imageUrl || fallbackImage}
            alt={threatProfile.name}
          />
          <span className="number-1">Most Dangerous</span>
        </div>
        <div className="card-content">
          <h3>{threatProfile.name}</h3>
          <p className="organization">{threatProfile.organization}</p>
          <p className="status">Status: {threatProfile.status}</p>
          <p className="attacks">Attacks: {threatProfile.attackCount}</p>
        </div>
      </div>
      <hr />
    </section>
  )
}

export default MostDangerous

