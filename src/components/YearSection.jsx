import AwardGroup from './AwardGroup'

function YearSection({ year, awards }) {
  const groups = [...new Set(awards.map((award) => award.group))]

  return (
    <section className="mb-5">
      <h2 className="badge rounded-pill bg-lime text-dark fs-6 fw-medium px-3 py-2 mx-3 mx-md-5 mb-4">
        {year}
      </h2>
      <div className="border-top">
        {groups.map((group) => (
          <AwardGroup
            key={group}
            group={group}
            awards={awards.filter((award) => award.group === group)}
          />
        ))}
      </div>
    </section>
  )
}

export default YearSection
