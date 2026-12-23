import Login from "../components/Login";
import Register from "../components/Register";
import {Route,Routes} from 'react-router-dom';

function AppRoutes(){
    return(
        <Routes>
            <Route path="/login" element={<Login/>} />
            <Route path="/register" element={<Register/>} />
        </Routes>
    )
}
export default AppRoutes