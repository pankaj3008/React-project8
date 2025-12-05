import { createContext, useState } from "react";



export let PrivateRoutes = createContext();

export function PrivateRoutesProvider({children}){

    let savedUser = localStorage.getItem("user");
    let [user,setUser] = useState(savedUser ? JSON.parse(savedUser):null);


    async function fetchData(obj){
        try{

            let data = await fetch(`https://project-1-728e4-default-rtdb.firebaseio.com/users.json`);

            let res = await data.json();

             if (!res) return { success: false, message: "No users found" };

            let final = Object.entries(res);

            console.log("PrivateRoute" , final);
            console.log(obj);


            let foundUser = final.find(([id, user])=>
          user.email === obj.email && user.password === obj.password
      );

            console.log("Logged user" , foundUser[1]);


            if(foundUser){
                setUser(foundUser[1]);

                localStorage.setItem("user",JSON.stringify(foundUser[1]));

                alert("Login Successfully");
                return {success: true , message : 'Login Successfully'}
            }else{
                return {
                    success:false , message:"User not found"}
                }
            }
            
            
            catch(e){
            console.log(e.message);
           return { success: false, message: e.message };

        }
    }

    return (

        <>

        <PrivateRoutes.Provider value={{user, fetchData}}>
            {children}
        </PrivateRoutes.Provider>
        
        </>
    )


}