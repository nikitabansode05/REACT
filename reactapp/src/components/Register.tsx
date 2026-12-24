import {useState,useEffect} from 'react'

interface User{
    name:string;
    mobileNo:number;
    city:string;
    pincode:number;
    password:string;
}

function Register(){
    const[users,setUsers]=useState<User[]>([]);
    const[user,setUser]=useState<User>({name:"",mobileNo:0,city:"",pincode:0,password:""});

    useEffect(() => {
        const fetchUsers = async () => {
                const response = await fetch("http://localhost:5007/api/users");
                const data: User[] = await response.json();
                setUsers(data);
        };
        fetchUsers();
    }, []);


    // POST API
    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:5007/api/users",{
                    method: "POST",
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify(user)
                }
            );
            // Add newly registered user to state
            setUsers(prevUsers => [...prevUsers, user]);
        }
        catch (err) {alert("Unable to register user");}
    };
  return(
    <div>
     <h2>Register</h2>
     <form onSubmit={handleRegister}>
        <p>Name:</p>
        <input type="text" value={user.name} onChange={(e)=>setUser({...user,name:e.target.value})} />
        <p>Mobile Number:</p>
        <input type="number" value={user.mobileNo} onChange={(e)=>setUser({...user,mobileNo:e.target.value})}/>
        <p>City</p>
        <input type="text" value={user.city} onChange={(e)=>setUser({...user,city:e.target.value})}/>
        <p>Pincode:</p>
        <input type="number" value={user.pincode} onChange={(e)=>setUser({...user,pincode:e.target.value})}/>
        <p>Password:</p>
        <input type="password" value={user.password} onChange={(e)=>setUser({...user,password:e.target.value})}/><br/>
        <button type="submit">Register</button>
     </form>
     <br/>
     <hr />
     <br/>
    <h2>Registerd User</h2>
    {users.map((u)=>(
        <div>
            <p>Name:{u.name}</p>
        </div>
    ))}
       </div>
    )

}
export default Register