import {useForm} from "react-hook-form"
import { nanoid } from "nanoid"
import { Link, useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { asyncloginuser } from "../store/actions/userAction"
const Login = () => {
const { register, reset, handleSubmit} = useForm()
const navigate = useNavigate()
const dispatch = useDispatch()
const LoginHandler = (user) =>{
    
    navigate("/")

    dispatch(asyncloginuser(user))
}
  return (
    <form onSubmit={handleSubmit(LoginHandler)} className='flex flex-col justify-start items-start w-1/2 m-[10%]' action="">

        
        <input
        {...register("email")}
        className='w-1/2 outline-0 border-b' type="email" placeholder='Jhon@doe.com'/>
        <input
        {...register("password")}
        className='w-1/2 outline-0 border-b' type="password" placeholder='*******'/>
        <button className="flex items-center justify-center m-10 rounded bg-[#329af0] border-1 h-7 w-25">Login User</button>

        <p>Don't Have An Account
          <Link className="p-5 text-blue-400" to="/register">Register</Link>
        </p>

    </form>
  )
}

export default Login
