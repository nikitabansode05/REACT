import Login from "../components/Login";
import Register from "../components/Register";
import Users from "../components/User"
import {Route,Routes} from 'react-router-dom';

function AppRoutes(){
    return(
        <Routes>
            <Route path="/login" element={<Login/>} />
            <Route path="/register" element={<Register/>} />
            <Route path="/users" element={<Users/>} />
        </Routes>
    )
}
export default AppRoutes