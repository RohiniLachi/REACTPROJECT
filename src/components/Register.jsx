import{useState}from "react";
import"../styles/register.css";

function Register(){
    const [name,setname]=useState("");
    const [email,setemail]=useState("");
    const [password,setpassword]=useState("");

    const handleSubmit=(e)=>{
        e.preventDefault();//prevent page reload

        const userData={
            name,email,password};
            console.log("register user:", userData);
            alert("Registration succesful!");

            localStorage.setItem("user",JSON.stringify(userData));
            setname("");
            setemail("");
            setpassword("");
        };
        return(
            <div className="register-container">
                <div className="register-card">
                    <h2>Register</h2>

                    <form onSubmit={handleSubmit}>
                        <label>Full Name</label>
                        <input type="text" placeholder="enter name" value={name} onChange={(e)=> setname(e.target.value)}/>
                        <label>Email</label>
                        <input type="email" placeholder="enter email" value={email} onChange={(e)=> setemail(e.target.value)}/>
                        <label>password</label>
                        <input type="password" placeholder="create password" value={password} onChange={(e)=> setpassword(e.target.value)}/>
                        <button type="submit" >register</button>
                    </form>
                </div>
            </div>
        );
    }
    export default Register;




