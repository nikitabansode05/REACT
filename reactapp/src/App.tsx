import './App.css'
import {BrowserRouter,Link} from 'react-router-dom';
import AppRoutes from './routes/AppRoutes'

function App() {
  return(
    <BrowserRouter>
      <nav>
        <Link to="/login">Login</Link><br/>
        <Link to="/register">Register</Link>
      </nav>
      <AppRoutes/>
    </BrowserRouter>
  );
}

export default App;
