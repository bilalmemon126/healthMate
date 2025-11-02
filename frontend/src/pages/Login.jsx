import React from 'react'
import { NavLink } from 'react-router-dom'

function Login() {
    return (
        <>
            <div className='w-full h-screen flex items-center justify-center'>
                <div className='w-[35%] bg-brand-light rounded-md p-5 flex flex-col gap-7.5 shadow-lg items-center bg-bg-light'>
                    <h1 className='w-full text-3xl text-center font-semibold pb-3 text-text-dark border-b border-bg-dark'>Login</h1>
                    <form action="/login" className='w-full flex flex-col gap-5'>
                        <input type="email" name='email' placeholder='Enter Email' required className={`bg-white p-2.5 rounded`} />
                        <input type="password" name='password' placeholder='Enter Password' required className={`bg-white p-2.5 rounded`} />
                        {/* <p className='text-center text-red-600 font-medium'>{error?.message}</p> */}
                        <button className="border bg-bg-dark px-4 py-2 rounded-lg text-white">
                            Login
                        </button>
                    </form>
                    <div id="signUpAndForgotPassword" className='w-full flex justify-between px-5'>
                        <NavLink to={"/register"} className={"signUp text-text-dark"}>Sign up</NavLink>
                        <NavLink to={"/forgotpassword"} className={"forgotPassword text-text-dark"}>Forgot Password</NavLink>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login