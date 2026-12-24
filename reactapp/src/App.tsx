import './App.css'
import {BrowserRouter,Link} from 'react-router-dom';
import AppRoutes from './routes/AppRoutes'

function App() {
  return(
    <BrowserRouter>
      <nav>
        <Link to="/login">Login</Link><br/>
        <Link to="/register">Register</Link>
        {/* <Link to="/users">Register</Link> */}
      </nav>
      <AppRoutes/>
    </BrowserRouter>
  );
}

export default App;

// import { useEffect, useState } from 'react';
// import ProductList from './components/ProductList';

// import './App.css';
// function App() {
   
//    return (
//     <>
//     <div>
//        <ProductList/>
//     </div>
//     </>
//   )
// }

// export default App
