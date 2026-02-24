import{useEffect} from"react";
import{useNavigate} from"react-router-dom";
import"../styles/logout.css";

function Logout(){
    const navigate = useNavigate();
    useEffect(()=>{
        //clear stored user data
        localStorage.removeItem("user");

        //auto redirect after2 seconds
        const timer = setTimeout(()=>{
            navigate("/login");
        },2000);
    
    //cleanup function
    return()=> clearTimeout(timer);
    },[navigate]);
const logoutNow=()=>{
    localStorage.removeItem("user");
    navigate("/login");
};

return(
    <div className="container d-flex justify-content-center align-item-center vh-100">
    <div className="card shadow-lg text-center p-4"
    style={{ maxwidth:"450px",width:"100%"}}>

        <div className="mb-3">
    <div className="display-6 text-success">
   <i className ="bi bi-check-circle-fill"></i>
   </div>
   </div>

   <h3 className="mb-3 text-primary">
   you have been logged out
   </h3>
   <p className="text-muted">
    thankyou for visting job portal
   redirecting to login page..</p>
   <div className="d-grid gap-2 mt-3">
    <button className="btn btn-primary">
    onClick={logoutNow}
    
    go to login now
    </button>
    </div>
    </div>
    </div>
);
}
export default Logout;
