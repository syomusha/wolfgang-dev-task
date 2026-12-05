function AwardItem({ award }) { 

  return <li><span>{award.category} – {award.result}</span></li>
}

export default AwardItem
