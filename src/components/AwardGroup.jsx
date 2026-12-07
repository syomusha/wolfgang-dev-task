import AwardItem from './AwardItem'

function AwardGroup({ group, awards }) {
  // short badge text from the group name, e.g. "Global Search Awards" -> "GSA"
  const initials = group
    .split(' ')
    .map((word) => word[0])
    .join('')

  return (
    <article className="award-group row g-4 align-items-center mx-0 px-2 px-md-4 py-5 border-bottom">
      <div className="col-12 col-lg-5 d-flex align-items-center gap-3">
        <div className="award-badge bg-light rounded-4 d-flex align-items-center justify-content-center fw-bold flex-shrink-0">
          {initials}
        </div>
        <h3 className="h4 fw-bold text-uppercase mb-0">{group}</h3>
      </div>
      <div className="col-12 col-lg-7">
        <div className="award-columns row small text-body-tertiary mb-1">
          <span className="col">Category</span>
          <span className="col-3">Awards</span>
        </div>
        <ul className="list-unstyled mb-0">
          {awards.map((award) => (
            <AwardItem key={award.id} award={award} />
          ))}
        </ul>
      </div>
    </article>
  )
}

export default AwardGroup
