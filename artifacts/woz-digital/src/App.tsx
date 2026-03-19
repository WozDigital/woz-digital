import { Switch, Route, Router as WouterRouter } from 'wouter';
import Layout from './components/Layout';
import Home from './pages/Home';
import PointOfView from './pages/PointOfView';
import Advisory from './pages/Advisory';
import About from './pages/About';
import LetsTalk from './pages/LetsTalk';
import NotFound from './pages/not-found';

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/point-of-view" component={PointOfView} />
        <Route path="/advisory" component={Advisory} />
        <Route path="/about" component={About} />
        <Route path="/lets-talk" component={LetsTalk} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Router />
    </WouterRouter>
  );
}

export default App;
