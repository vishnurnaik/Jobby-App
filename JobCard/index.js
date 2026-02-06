import './index.css'

const JobCard = props => {
  const {jobDetails} = props
  const {
    title,
    rating,
    location,
    employmentType,
    packagePerAnnum,
    companyLogoUrl,
    jobDescription,
  } = jobDetails

  return (
    <li className="job-card">
      <div className="job-card-top">
        <img src={companyLogoUrl} alt="company logo" className="company-logo" />
        <div className="job-title-block">
          <h2 className="job-title">{title}</h2>
          <div className="job-meta">
            <span className="rating">⭐ {rating}</span>
          </div>
        </div>
        <div className="job-package">{packagePerAnnum}</div>
      </div>

      <div className="job-meta-row">
        <span className="job-location">📍 {location}</span>
        <span className="job-employment">{employmentType}</span>
      </div>

      <hr className="job-divider" />

      <h3 className="desc-heading">Description</h3>
      <p className="job-desc">{jobDescription}</p>
    </li>
  )
}

export default JobCard
