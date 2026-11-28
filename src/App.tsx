import { Redirect, Route, Switch } from 'wouter'
import Layout from './components/Layout'
import Aktivitet from './pages/Aktivitet'
import Bilder from './pages/Bilder'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import OmOss from './pages/OmOss'
import Utleie from './pages/Utleie'

export default function App() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/bilder" component={Bilder} />
        <Route path="/utleie" component={Utleie} />
        <Route path="/om-oss" component={OmOss} />
        <Route path="/aktivitet" component={Aktivitet} />

        {/* Old URLs from V1 */}
        <Route path="/arrangement">
          <Redirect to="/aktivitet" replace />
        </Route>
        <Route path="/kontakt-oss">
          <Redirect to="/utleie" replace />
        </Route>
        <Route path="/utleie/priser">
          <Redirect to="/utleie#priser" replace />
        </Route>
        <Route path="/utleie/:rest*">
          <Redirect to="/utleie" replace />
        </Route>

        <Route component={NotFound} />
      </Switch>
    </Layout>
  )
}
