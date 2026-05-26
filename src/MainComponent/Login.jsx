import React from 'react'
import "../style/Login.css"
 const Login = () => {
  return (
    <div className='login'>
        <form >
            <h1>Login</h1>
            <input type="email" placeholder='enter the email'/>
            <input type="password" />
            <input type="submit" />

        </form>

    </div>
  )
}
export default Login;