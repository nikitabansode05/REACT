import React from "react";
import Header from "../layout/Header";
import {Route, Routes } from 'react-router-dom';
import CreateTeam from '../team/CreateTeam';
import UserList from "../team/UserList";
import Counter from "../Counter";
import GoodBye from "../GoodBye";
import Hello from "../Hello";
import Register from "../Register";
import CompanyChange from "../CompanyChange";
import StudentList from "../team/StudentList";

const Routing=()=>{
    return(
        <div>
         <Header />
        <Routes>
          <Route path="/create" element={<CreateTeam />} />
          <Route path="/show" element={<UserList />}/>
          <Route path="/count" element={<Counter />} />
          <Route path="/hello" element={<Hello />}/>
          <Route path="/goodbye" element={<GoodBye/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/company" element={<CompanyChange/>} />
          <Route path="/students" element={<StudentList />} />
        </Routes>
        </div>
    );
}
export default Routing;