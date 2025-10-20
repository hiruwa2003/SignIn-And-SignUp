import React from 'react'
import '../Login/Login.css'
import Video from '../../LoginAssets/Video.mp4'
import BackgroundV from '../../LoginAssets/backgroundV.mp4'
import logo from '../../LoginAssets/logo.jpg'
import { Link } from 'react-router-dom'
import { FaUserShield } from 'react-icons/fa'
import { BsFillShieldLockFill } from 'react-icons/bs'
import { AiOutlineSwapRight } from 'react-icons/ai'

const Login = () => {
  return (
    <div className='loginPage-flex'>
     
      <video className='backgroundV' src={BackgroundV} autoPlay muted loop playsInline aria-hidden="true" />
      <div className="container flex">

        <div className="videoDiv"> 
        <video src={Video} autoPlay muted loop></video>

        <div className="textDiv">
          <h2 className='title'>Welcome Back My Personal WebPage</h2>
          <p className='my'>Hey I'm glad to see you again!</p>
        </div>

       <div className="footerDiv flex">
        <span className="text">Don't have an account?</span>
        <Link to='/register'>
          <button className='btn'>Sign Up</button>
        </Link>
       
       
       </div>
        </div>

        <div className="formDiv flex">
          <div className='headerDiv'>
            <img src={logo} alt = "Logo Image"/>
            <h3>Hey I'M Hirusha </h3>
       </div>

        <form action="" className='form grid'>
            <span className='showMessage'>Login Status will go here</span>
            <div className="inputDiv">
              <label htmlFor="username">Username</label>
              <div className="input flex">
               <FaUserShield className='icon'/>  
                <input type="text" id='username' placeholder='Enter your username' />
              </div>
              </div>

               <div className="inputDiv">
              <label htmlFor="password">Password</label>
              <div className="input flex">
               <BsFillShieldLockFill className='icon'/>  
                <input type="password" id='password' placeholder='Enter your password' />
              </div>
              </div>
              <button type='submit' className='btn1'>
                <span>Login </span>
                <AiOutlineSwapRight className='icon1' />
              </button>

              <span className="forgotPassword">
                Forgot Password? <a href="#">Reset it</a>

              </span>
        </form>
          
          </div>
     </div> 
   </div>
  )
}

export default Login
