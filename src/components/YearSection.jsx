import AwardGroup from './AwardGroup'

function YearSection({ year, awards }) {
  const groups = [...new Set(awards.map((award) => award.group))]

  return (
    <section>
      <h2>{year}</h2>
      {groups.map((group) => (
        <AwardGroup
          key={group}
          group={group}
          awards={awards.filter((award) => award.group === group)}
        />
      ))}
    </section>
  )
}

export default YearSection
