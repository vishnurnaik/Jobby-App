import React, {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import Header from '../Header'
import JobCard from '../JobCard'
import Profile from '../Profile'
import './index.css'

const HEADER_HEIGHT = 64 // px; keep consistent with your Header CSS
const LEFT_WIDTH = 320 // px; width of left column

const Jobs = () => {
  const [jobsList, setJobsList] = useState([])
  const [status, setStatus] = useState('INITIAL') // 'INITIAL'|'LOADING'|'SUCCESS'|'FAILURE'
  const [search, setSearch] = useState('')
  const [employmentTypes, setEmploymentTypes] = useState([])
  const [salaryRange, setSalaryRange] = useState('')

  // getJobs defined BEFORE useEffect (lint)
  const getJobs = async () => {
    setStatus('LOADING')
    const jwtToken = Cookies.get('jwt_token')
    if (!jwtToken) {
      setStatus('FAILURE')
      return
    }

    const employmentQuery = employmentTypes.join(',')
    const url = `https://apis.ccbp.in/jobs?employment_type=${encodeURIComponent(
      employmentQuery,
    )}&minimum_package=${encodeURIComponent(
      salaryRange,
    )}&search=${encodeURIComponent(search)}`

    try {
      const res = await fetch(url, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      })
      if (!res.ok) {
        setStatus('FAILURE')
        return
      }
      const data = await res.json()
      const updated = data.jobs.map(job => ({
        id: job.id,
        title: job.title,
        rating: job.rating,
        companyLogoUrl: job.company_logo_url,
        employmentType: job.employment_type,
        location: job.location,
        packagePerAnnum: job.package_per_annum,
        jobDescription: job.job_description,
      }))
      setJobsList(updated)
      setStatus('SUCCESS')
    } catch (e) {
      setStatus('FAILURE')
    }
  }

  useEffect(() => {
    getJobs()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // initial fetch

  const toggleEmploymentType = id => {
    setEmploymentTypes(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id)
      return [...prev, id]
    })
  }

  const onSalaryChange = id => setSalaryRange(id)

  const onSearchClick = () => getJobs()

  // RENDER
  return (
    <>
      <Header />
      {/* root wrapper reserves header height so header doesn't cover content */}
      <div
        className="jobs-root"
        style={{paddingTop: `${HEADER_HEIGHT}px`}} /* keeps header space */
      >
        {/* LEFT COLUMN: fixed (no scroll) */}
        <aside
          className="jobs-left"
          style={{
            width: `${LEFT_WIDTH}px`,
            top: `${HEADER_HEIGHT}px`,
            height: `calc(100vh - ${HEADER_HEIGHT}px)`,
          }}
        >
          {/* Profile (ensure Profile renders name/bio inside .profile-text) */}
          <Profile />

          {/* Filters block */}
          <div className="filters-block">
            <h3 className="filters-title">Type of Employment</h3>
            <ul className="filters-list">
              <li>
                <label>
                  <input
                    type="checkbox"
                    value="FULLTIME"
                    checked={employmentTypes.includes('FULLTIME')}
                    onChange={() => toggleEmploymentType('FULLTIME')}
                  />
                  <span>Full Time</span>
                </label>
              </li>
              <li>
                <label>
                  <input
                    type="checkbox"
                    value="PARTTIME"
                    checked={employmentTypes.includes('PARTTIME')}
                    onChange={() => toggleEmploymentType('PARTTIME')}
                  />
                  <span>Part Time</span>
                </label>
              </li>
              <li>
                <label>
                  <input
                    type="checkbox"
                    value="FREELANCE"
                    checked={employmentTypes.includes('FREELANCE')}
                    onChange={() => toggleEmploymentType('FREELANCE')}
                  />
                  <span>Freelance</span>
                </label>
              </li>
              <li>
                <label>
                  <input
                    type="checkbox"
                    value="INTERNSHIP"
                    checked={employmentTypes.includes('INTERNSHIP')}
                    onChange={() => toggleEmploymentType('INTERNSHIP')}
                  />
                  <span>Internship</span>
                </label>
              </li>
            </ul>

            <h3 className="filters-title">Salary Range</h3>
            <ul className="filters-list">
              <li>
                <label>
                  <input
                    type="radio"
                    name="salary"
                    value="1000000"
                    checked={salaryRange === '1000000'}
                    onChange={() => onSalaryChange('1000000')}
                  />
                  <span>10 LPA and above</span>
                </label>
              </li>
              <li>
                <label>
                  <input
                    type="radio"
                    name="salary"
                    value="2000000"
                    checked={salaryRange === '2000000'}
                    onChange={() => onSalaryChange('2000000')}
                  />
                  <span>20 LPA and above</span>
                </label>
              </li>
              <li>
                <label>
                  <input
                    type="radio"
                    name="salary"
                    value="3000000"
                    checked={salaryRange === '3000000'}
                    onChange={() => onSalaryChange('3000000')}
                  />
                  <span>30 LPA and above</span>
                </label>
              </li>
              <li>
                <label>
                  <input
                    type="radio"
                    name="salary"
                    value="4000000"
                    checked={salaryRange === '4000000'}
                    onChange={() => onSalaryChange('4000000')}
                  />
                  <span>40 LPA and above</span>
                </label>
              </li>
            </ul>

            <div className="apply-filters">
              <button type="button" onClick={onSearchClick}>
                Apply Filters
              </button>
            </div>
          </div>
        </aside>

        {/* RIGHT / MAIN: margin-left equals left width; this is the only scrollable area */}
        <main
          className="jobs-main"
          style={{
            marginLeft: `${LEFT_WIDTH}px`,
            height: `calc(100vh - ${HEADER_HEIGHT}px)`,
          }}
        >
          {/* search bar */}
          <div className="jobs-search">
            <input
              type="search"
              placeholder="Search"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button type="button" onClick={onSearchClick}>
              Search
            </button>
          </div>

          {/* jobs list scrolls inside this main area */}
          <div className="jobs-list-wrapper">
            {status === 'LOADING' && <div className="loader">Loading...</div>}
            {status === 'FAILURE' && (
              <div className="failure">
                <p>Failed to load jobs. Try again.</p>
                <button onClick={getJobs}>Retry</button>
              </div>
            )}
            {status === 'SUCCESS' && jobsList.length === 0 && (
              <div className="no-jobs">No jobs found</div>
            )}
            {status === 'SUCCESS' && jobsList.length > 0 && (
              <ul className="jobs-list">
                {jobsList.map(job => (
                  <JobCard key={job.id} jobDetails={job} />
                ))}
              </ul>
            )}
          </div>
        </main>
      </div>
    </>
  )
}

export default Jobs
