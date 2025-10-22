import { useForm } from "react-hook-form"
import { nanoid } from "nanoid"
import { useDispatch } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { asynccreateproduct } from "../../store/actions/productAction"


const CreateProduct = () => {
  const { register, reset, handleSubmit } = useForm()
    const naviaget = useNavigate()
    const dispatch = useDispatch()

    const CreateProductHandler = (product) => {
        product.id = nanoid();
        console.log(product);

        naviaget("/products")
        dispatch(asynccreateproduct(product));
        
    }
    return (
        <div>
            <form onSubmit={handleSubmit(CreateProductHandler)} className='flex flex-col justify-start items-start w-1/2 m-[10%]' action="">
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
                
                <button className="flex items-center justify-center m-10 rounded bg-[#329af0] border-1 h-7 w-25">Create</button>

                

            </form>
        </div>
    )
}

export default CreateProduct
