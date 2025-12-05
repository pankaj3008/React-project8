import { useContext, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { PrivateRoutes} from "../routes/privateRoutes";
import { fetchFailed, fetchLoading, fetchSuccess  } from "../redux/action";
import "./login.css"



export function Login(){

    let dispatch = useDispatch();

    let navigate = useNavigate();

    let {fetchData} = useContext(PrivateRoutes);
    let loading = useSelector((state)=>state.loading);
    let error = useSelector((state)=>state.error)

    let [formData,setFormData] = useState({email:"", password:""});


    async function handleSubmit(e){
        e.preventDefault();
        console.log(formData);

        dispatch(fetchLoading());

        let obj = await fetchData(formData);

        if(obj?.success){
            dispatch(fetchSuccess());
            navigate("/home");

        }else {
      dispatch(fetchFailed(obj.message)); 
    }
    }

    return (
      <>
        <div className="loader-center">
          {loading && <h1>Loading....</h1>}
        </div>
    
        {!loading && (
          <div className="login-container">
            <h1>Login</h1>
    
            <form className="login-form" onSubmit={handleSubmit}>
              <div>
                <label>Email</label>
                <input
                  type="email"
                  onChange={(e)=>setFormData({...formData, email:e.target.value})}
                  required
                />
              </div>
    
              <div>
                <label>Password</label>
                <input
                  type="password"
                  onChange={(e)=>setFormData({...formData, password:e.target.value})}
                  required
                />
              </div>
    
              <input type="submit" value="Submit" />
            </form>
    
            <p className="text-center mt-3">
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>
          </div>
        )}
    
        {error && <div className="login-error">{error}</div>}
      </>
    );

}