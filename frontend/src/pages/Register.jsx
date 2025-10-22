import { useForm } from "react-hook-form"
import { nanoid } from "nanoid"
import { useDispatch } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { asyncregisteruser } from "../store/actions/userAction"
import Login from "../pages/Login"


const Register = () => {
    const { register, reset, handleSubmit } = useForm()
    const naviaget = useNavigate()
    const dispatch = useDispatch()

    const RegisterHandler = (user) => {
        user.id = nanoid();
        user.isAdmin = false;
        console.log(user)
        dispatch(asyncregisteruser(user));
        naviaget("/login")
    }
    return (
        <div>
            <form onSubmit={handleSubmit(RegisterHandler)} className='flex flex-col justify-start items-start w-1/2 m-[10%]' action="">

                <input
                    {...register("username")}
                    className='w-1/2 outline-0 border-b' type="text" placeholder='JhonD' />
                <input
                    {...register("email")}
                    className='w-1/2 outline-0 border-b' type="email" placeholder='Jhon@doe.com' />
                <input
                    {...register("password")}
                    className='w-1/2 outline-0 border-b' type="password" placeholder='*******' />
                <button className="flex items-center justify-center m-10 rounded bg-[#329af0] border-1 h-7 w-25">Register</button>

                <p>Have An Account
                    <Link className="p-5 text-blue-400" to="/login">Login</Link>
                </p>

            </form>
        </div>
    )
}

export default Register
