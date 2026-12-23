import {useState,useEffect} from 'react'

interface User{
    name:string;
    mobileNo:number;
    city:string;
    pincode:number;
    password:string;
}

function Register(){
    const[user,setUser]=useState<User[]>([]);

    // useEffect(()=>{
    //     async function fetchUsers(){
    //        const response=await fetch("http://localhost:5007/api/users")
    //        const data:User[]=await response.json();
    //        setUsers(data);
    //     }
    //     fetchUsers();
    // },[])

    // const handleRegister =async (e:React.FormEvent) =>{
    //     e.PreventDefault();
    //     try{
    //         const response= await fetch("http://localhost:5007/api/users",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(user)});
    //         setUsers(prevUsers=>[...prevUsers,user]);        
    //     }catch(err){
    //         alert("Cant register");
    //     }
    // }
     useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                const response = await fetch("http://localhost:5000/api/users");
                if (!response.ok) {throw new Error("Failed to fetch users");}
                const data: User[] = await response.json();
                setUser(data);
            }
            catch (err) {setError("Unable to fetch users");}
            finally {setLoading(false);}
        };
        fetchUsers();
    }, []);


    // POST API
    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:5000/api/users",{
                    method: "POST",
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify(user)
                }
            );
            if (!response.ok) {throw new Error("Registration failed");}
            // Add newly registered user to state
            setUsers(prevUsers => [...prevUsers, user]);
            // Clear form
            setUser({name: "",password: ""});
            alert("User registered successfully!");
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
        <input type="password" value={user.password} onChange={(e)=>setUser({...user,password:e.target.value})}/>
        <button type="submit">Register</button>
     </form>
     <hr />
    <h2>Registerd User</h2>
    {user.map((u,index)=>(
        <div key={index}>
            <p>Name:{u.name}</p>
        </div>
    ))} 
       {/* <p>Name:</p><input type="text" />
       <p>Mobile No:</p><input type="number"/>
       <p>City:</p><input type="text" />
       <p>PinCode:</p><input type="number"/>
       <p>Password:</p><input type="password" /> */}
       </div>
    )

}
export default Register