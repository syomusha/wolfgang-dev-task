import YearSection from './YearSection'

function AwardsList({ awards }) {
  const years = [...new Set(awards.map((award) => award.year))]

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
