import {Switch, Route} from 'react-router-dom'
import Login from './Login'
import Home from './Home'
import Jobs from './Jobs'
import ProtectedRoute from './ProtectedRoute'
import NotFound from './NotFound'

const App = () => (
  <Switch>
    <Route exact path="/login" component={Login} />
    <ProtectedRoute exact path="/" component={Home} />
    <ProtectedRoute exact path="/jobs" component={Jobs} />
    <Route component={NotFound} />
  </Switch>
)

export default App
