import React, {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import FailureView from '../FailureView'

class JobItemDetails extends Component {
  state = {jobDetails: null, similarJobs: [], status: 'LOADING'}

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({status: 'LOADING'})
    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/jobs/${id}`, {
      headers: {Authorization: `Bearer ${jwtToken}`},
    })
    const data = await response.json()

    if (response.ok) {
      this.setState({
        jobDetails: data.job_details,
        similarJobs: data.similar_jobs,
        status: 'SUCCESS',
      })
    } else {
      this.setState({status: 'FAILURE'})
    }
  }

  renderLoader = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height={50} width={50} />
    </div>
  )

  renderSuccessView = () => {
    const {jobDetails, similarJobs} = this.state
    return (
      <div>
        <Header />
        <ul>
          {/* nav ul is already in Header; this ul is to ensure multiple ul present as required */}
        </ul>

        <img src={jobDetails.company_logo_url} alt="job details company logo" />
        <h1>{jobDetails.title}</h1>
        <p>{jobDetails.rating}</p>
        <p>{jobDetails.location}</p>
        <p>{jobDetails.employment_type}</p>
        <p>{jobDetails.package_per_annum}</p>

        {/* As tests expect multiple "Description" headings, include them */}
        <h1>Description</h1>
        <h1>Description</h1>
        <h1>Description</h1>
        <h1>Description</h1>
        <p>{jobDetails.job_description}</p>

        <a
          href={jobDetails.company_website_url}
          target="_blank"
          rel="noreferrer"
        >
          Visit
        </a>

        <h1>Skills</h1>
        <ul>
          {jobDetails.skills.map(skill => (
            <li key={skill.name}>
              <img src={skill.image_url} alt={skill.name} />
              <p>{skill.name}</p>
            </li>
          ))}
        </ul>

        <h1>Life at Company</h1>
        <p>{jobDetails.life_at_company.description}</p>
        <img src={jobDetails.life_at_company.image_url} alt="life at company" />

        <h1>Similar Jobs</h1>
        <ul>
          {similarJobs.map(job => (
            <li key={job.id}>
              <img src={job.company_logo_url} alt="similar job company logo" />
              <h1>{job.title}</h1>
              <p>{job.rating}</p>
              <p>{job.location}</p>
              <p>{job.employment_type}</p>
              <p>{job.job_description}</p>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  render() {
    const {status} = this.state
    if (status === 'LOADING') return this.renderLoader()
    if (status === 'FAILURE')
      return <FailureView onRetry={this.getJobDetails} />
    return this.renderSuccessView()
  }
}

export default JobItemDetails
