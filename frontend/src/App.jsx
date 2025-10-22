import { useEffect } from "react";
import axios from "../src/api/axiosconfig"
import {useDispatch, useSelector} from "react-redux"

import Mainroutes from "./routes/Mainroutes";
import Nav from "./components/Nav";
import { asynccurrentuser } from "./store/actions/userAction";
import { asyncloadproducts } from "./store/actions/productAction";

const App = () => {
   const dispatch =useDispatch()
  useEffect(() => {
    dispatch(asynccurrentuser())
    dispatch(asyncloadproducts())
  },[])
  
  return (
    <div className="overflow-auto p-5 h-screen w-screen bg-gray-600">
      <Nav />
      <Mainroutes />
    </div>
  )
}

export default App
