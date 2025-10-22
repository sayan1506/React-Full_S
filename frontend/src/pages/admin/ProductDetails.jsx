import React from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from "react-redux"
import { useForm } from "react-hook-form"
import { nanoid } from "nanoid"
import { useDispatch } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { asyncdeleteproduct, asyncupdateproduct } from "../../store/actions/productAction"
const ProductDetails = () => {

  const { id }=useParams();
  console.log(id);
  const {
    productsReducer: { products },
    userReducer: { users },
  } = useSelector((state) => state);
  const product = products?.find((product) => product.id == id)
  console.log(product);
  
const { register, reset, handleSubmit } = useForm({
  defaultValues: {
            image: product?.image,
            title: product?.title,
            price: product?.price,
            category: product?.category,
            description: product?.description,
        },
})
    const naviaget = useNavigate()
    const dispatch = useDispatch();
    const UpdateProductHandler = (product) => {
        dispatch(asyncupdateproduct(id, product));
    };
    // const users = useSelector((state) => state.userReducer.users);

    const DeleteHandler = () => {
        dispatch(asyncdeleteproduct(id));
        naviaget("/products");
    };

  return product ?(
    <div className=''>
    <div className='w-full h-full flex justify-around'>
      <img className='w-100 h-80 object-cover' src={product.image} alt="" />
      <div>
        <p className='text-3xl m-10'>{product.description}</p>
        <h4>${product.price}</h4>
      </div>
    </div>
    <hr />
    {users && users?.isAdmin && (
    <div>
      <form onSubmit={handleSubmit(UpdateProductHandler)} className='flex flex-col justify-start items-start w-1/2 m-[10%]' action="">
                <input
                    {...register("image")}
                    className='w-1/2 outline-0 border-b' type="url" placeholder='image url' />
                <input
                    {...register("title")}
                    className='w-1/2 outline-0 border-b' type="text" placeholder='title' />
                <input
                    {...register("price")}
                    className='w-1/2 outline-0 border-b' type="text" placeholder='0.00' />
                <textarea
                    {...register("description")}
                    className='w-1/2 outline-0 border-b' type="text" placeholder='Enter DEscription' ></textarea>
                <input
                    {...register("category")}
                    className='w-1/2 outline-0 border-b' type="text" placeholder='category' />
                
                <button className="flex items-center justify-center m-10 rounded bg-[#329af0] border-1 h-7 w-25">Update</button>

                <button
                        type="button"
                        onClick={DeleteHandler}
                        className="mt-5 px-4 py-2 bg-red-400 rounded"
                    >
                        Delete Product
                    </button>

            </form>
    </div>
    )}
    </div>
  ): "Loading..."
}

export default ProductDetails
