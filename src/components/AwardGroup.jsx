import AwardItem from './AwardItem'

function AwardGroup({ group, awards }) {
  return (
    <article>
      <h3>{group}</h3>
      <ul>
        {awards.map((award) => (
          <AwardItem key={award.id} award={award} />
        ))}
      </ul>
    </article>
  )
}

export default AwardGroup
