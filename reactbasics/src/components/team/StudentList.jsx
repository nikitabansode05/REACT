import {useState, useEffect} from 'react';

const StudentList=()=>{
    const[students,setStudents]=useState([]);

    useEffect(()=>{
        fetch("http://localhost:8080/display")
        .then((response)=>response.json())
        .then((data)=>{
            setStudents(data);
        })
        .catch((error)=>{
            console.error(error);
        });
    },[])

    return(
        <div>
            {
                students.map((student)=>(
                    <div key={student.id}>
                        <p>{student.name}</p>
                        <p>{student.mail}</p>
                        <hr/>
                    </div>
                ))
            }
        </div>
    );
}
export default StudentList;