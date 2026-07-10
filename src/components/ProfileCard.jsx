function ProfileCard({ name, role, goal }) {
  return (
    <article className="profile-card">
      <div className="avatar" aria-hidden="true">
        R
      </div>
      <div>
        <p className="label">Componente con props</p>
        <h2>{name}</h2>
        <p className="role">{role}</p>
        <p>{goal}</p>
      </div>
    </article>
  )
}

export default ProfileCard
