import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { asynclogoutuser } from "../store/actions/userAction";

const Nav = () => {

  // const dispatch = useDispatch();
  // const navigate = useNavigate();
  const user = useSelector((state) => state.userReducer.users);

  // const LogoutHandler = () => {
  //     dispatch(asynclogoutuser());
  //     navigate("/");
  // };


  return (
    <nav className='flex justify-center items-center gap-x-5 p-10'>
      <NavLink to="/">Home</NavLink>


      {user ? (
        <>
          {user.isAdmin && (
            <NavLink to="/admin/create-product">Create Product</NavLink>
          )}
          <NavLink to="/products">Products</NavLink>
          {/* <button onClick={LogoutHandler}>Logout</button> */}
          <NavLink to="/admin/user-profile">Settings</NavLink>
        </>
      ) : (
        <NavLink to="/login">Login</NavLink>
      )}



    </nav>
  )
}

export default Nav
