import React, { useState } from 'react'
import "../style/Signup.css";
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  let Navigate =useNavigate();
  let [signupState, setsignup] = useState({
    name:"",
    email:"",
    password:"",
    Quiz:null
  });

  let handleInput = (eve) => {
    setsignup({...signupState, [eve.target.name]: eve.target.value});
  }

  async function handleSubmit(eve){
    eve.preventDefault();
    let res = await fetch("https://690ecf56bd0fefc30a0579b1.mockapi.io/Api/users",{
      method:"POST",
      headers:{
        "content-type":"application/json"
      },
      body:JSON.stringify(signupState)
    });

    console.log(res);

    setsignup({
      name:"",
      email:"",
      password:"",
      Quiz:null
    });
    if(typeof userResult =="object"){
      Navigate("./login");
    }
  }

  return (
    <div className='signup'>
        <form action="" onSubmit={handleSubmit}>
            <input type="text" placeholder='enter the user name' id='username' name='name' onInput={handleInput} value={signupState.name}/>
            <input type="text" placeholder='enter the email' id='email' name='email' onInput={handleInput} value={signupState.email}/>
            <input type="password" placeholder='enter the password' id='password' name='password' onInput={handleInput} value={signupState.password}/>
            <input type="submit" disabled={signupState.name && signupState.email && signupState.password ? false : true}/>
        </form>
    </div>
  )
}

export default Signup;
