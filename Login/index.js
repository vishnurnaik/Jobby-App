import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import './index.css'

const loginApiUrl = 'https://apis.ccbp.in/login'
const websiteLogo = 'https://assets.ccbp.in/frontend/react-js/logo-img.png'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showError: false,
    errorMsg: '',
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state

    const response = await fetch(loginApiUrl, {
      method: 'POST',
      body: JSON.stringify({username, password}),
    })

    const data = await response.json()

    if (response.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      const {history} = this.props
      history.replace('/')
    } else {
      this.setState({
        showError: true,
        errorMsg: data.error_msg,
      })
    }
  }

  render() {
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    const {username, password, showError, errorMsg} = this.state

    return (
      <div className="login-bg">
        <form className="login-card" onSubmit={this.submitForm}>
          <img src={websiteLogo} alt="website logo" className="login-logo" />

          <div className="input-container">
            <label htmlFor="username" className="input-label">
              USERNAME
            </label>
            <input
              id="username"
              type="text"
              className="login-input"
              value={username}
              onChange={this.onChangeUsername}
            />
          </div>

          <div className="input-container">
            <label htmlFor="password" className="input-label">
              PASSWORD
            </label>
            <input
              id="password"
              type="password"
              className="login-input"
              value={password}
              onChange={this.onChangePassword}
            />
          </div>

          <button type="submit" className="login-button">
            Login
          </button>

          {showError && <p className="error-msg">*{errorMsg}</p>}
        </form>
      </div>
    )
  }
}

export default Login
