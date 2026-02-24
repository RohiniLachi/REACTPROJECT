import{useState} from"react";
import"../styles/login.css";

function Login(){
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");

    const handleSubmit=(e)=>{
        e.preventDefault();
        alert("login successfully!");
        console.log("Email:",email);
        console.log("Password:",password);
    };
    return (
        <div className="login-card">
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
        <label> email </label>
        <input type="email"
        placeholder="enter email"
        value={email}
        onChange={(e)=> setEmail(e.target.value)}
        />
        <label>Password</label>
        <input type="email"
        placeholder="enter password"
        value={password}
        onChange={(e)=> setPassword(e.target.value)}
        />
        <button type="submit">login</button>


        
        </form>
        </div>

    );
}
export default Login;