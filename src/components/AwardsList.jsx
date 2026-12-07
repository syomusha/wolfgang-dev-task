import YearSection from './YearSection'

function AwardsList({ awards }) {
  const years = [...new Set(awards.map((award) => award.year))]

  if (awards.length === 0) {
    return <p className="fs-5 px-3 px-md-5 py-5">No awards match for this search</p>
  }

  return (
    <main>
      {years.map((year) => (
        <YearSection
          key={year}
          year={year}
          awards={awards.filter((award) => award.year === year)}
        />
      ))}
    </main>
  )
}

export default AwardsList
