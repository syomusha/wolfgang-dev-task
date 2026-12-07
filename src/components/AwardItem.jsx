function AwardItem({ award }) {
  return (
    <li className="row fw-medium">
      <span className="col">{award.category}</span>
      <span className="col-3">{award.result}</span>
    </li>
  )
}

export default AwardItem
