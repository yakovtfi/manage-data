import terroristsData from "./Data/Data.json";
import Header from "./components/Header";
import Searchpanel from "./components/Searchpanel"
import MostDangerous from "./components/MostDangerous";
import { normalizeTerrorist } from "./Utils";
import "./App.css";
import { useState } from "react";
import defaultImage from "./assets/images (1).jpg";

const STATUS_FILTER = ["All", "Active", "Quiet", "Dead", "Israeli Agent"];

function getMostDangerous(profiles) {
  const initialIndex = 0;

  const candidates = profiles.filter(
    (profile) =>
      profile.status === "Active" &&
      profile.attackCount > 0 &&
      profile.imageUrl,
  );

  if (candidates.length === 0) return null;

  const initial = candidates[initialIndex];
  return candidates.reduce(
    (max, current) => (current.attackCount > max.attackCount ? current : max),
    initial,
  );
}

function App() {

  const [profiles, _setProfiles] = useState(() =>
    terroristsData.map((item, index) => normalizeTerrorist(item, index))
  )
  
  const [searchName, setSearchName] = useState('')
  const [minAttacks, setMinAttacks] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  // 
  const [selectedProfile, setSelectedProfile] = useState(null)
  
  const trimmedQuery = searchName.trim().toLowerCase()
  const minAttacksValue = Number.parseInt(minAttacks, 10)

  const visibleProfiles = profiles.filter((profile) => {
    const byName = profile.name.toLowerCase().includes(trimmedQuery)
    const byAttacks = Number.isNaN(minAttacksValue) || profile.attackCount >= minAttacksValue
    const byStatus = statusFilter === 'All' || profile.status === statusFilter
    return byName && byAttacks && byStatus
  })

  const topThreat = getMostDangerous(profiles)

  const handleCardClick = (profile) => {
    setSelectedProfile(profile)
  }

  const handlePanelClose = () => {
    setSelectedProfile(null)
  }

  return (
    <div className="app">
      <Header />
      <Searchpanel
        byname={searchName}
        minAttacks={minAttacks}
        statusFilter={statusFilter}
        NameChange={setSearchName}
        MinAttacksChange={setMinAttacks}
        StatusFilterChange={setStatusFilter}
        statusOptions={STATUS_FILTER}
      />
      <MostDangerous
        threatProfile={topThreat}
        fallbackImage={defaultImage}
      />

      <section className="list-section">
        <h2>All Terrorists ({visibleProfiles.length})</h2>
        
        {visibleProfiles.length === 0 ? (
          <p className="empty-state">No terrorists match the current filters.</p>
        ) : (
          <div className="table-wrapper">
            <table className="terrorists-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Organization</th>
                  <th>Status</th>
                  <th>Attacks</th>
                  <th>Relation to Israel</th>
                </tr>
              </thead>
              <tbody>
                {visibleProfiles.map((profile) => (
                  <tr
                    key={profile.id}
                    onClick={() => handleCardClick(profile)}
                    className={topThreat && profile.id === topThreat.id ? 'highlighted-row' : ''}
                  >
                    <td className="image-cell">
                      <img
                        src={profile.imageUrl || defaultImage}
                        alt={profile.name}
                        className="table-image"
                      />
                    </td>
                    <td className="name-cell">{profile.name}</td>
                    <td>{profile.organization}</td>
                    <td>
                      <span className={`status-badge status-${profile.status.toLowerCase().replace(' ', '-')}`}>
                        {profile.status}
                      </span>
                    </td>
                    <td className="attacks-cell">{profile.attackCount}</td>
                    <td className="relation-cell">{profile.relationToIsrael}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </section>
      {selectedProfile && (
        <section className="details-panel">
          <p className="details-bonus">חלק מהבונוס</p>
          <div className="details-panel__content">
            <div className="details-panel__image">
              <img
                src={selectedProfile.imageUrl || defaultImage}
                alt={selectedProfile.name}
              />
            </div>
            <div className="details-panel__info">
              <div className="details-panel__header">
                <h3>{selectedProfile.name}</h3>
                <button
                  type="button"
                  className="details-panel__close"
                  onClick={handlePanelClose}
                >
                  Close
                </button>
              </div>
              <p className="organization">{selectedProfile.organization}</p>
              <p className="status">Status: {selectedProfile.status}</p>
              <p className="attacks">Attacks: {selectedProfile.attackCount}</p>
              <p className="relation">{selectedProfile.relationToIsrael}</p>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export default App
