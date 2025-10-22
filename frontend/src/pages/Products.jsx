import { useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
const Products = () => {

  const products = useSelector((state) => state.productsReducer.products);
  console.log(products);
  

  const renderproduct = products.map((product) => {
    return ( <div className="flex-col justify-start items-center p-2 border-2 h-[70vh] w-[20vw] m-5 bg-green-300" key={product.id}>
      <img className=" h-[40vh] w-[40vw]" src={product.image} alt="" />
      <h1 className="font-bold fon">{product.title}</h1>
      <p>{product.description.slice(0,100)}</p>
      <div className="flex justify-between">
        <p className="font-semibold">${product.price}</p>
        <button>Add to Cart</button>
      </div>
      <Link to={`/product/${product.id}`}>More Info</Link>
      
    </div>
    )
  
  })

  return (
    products.length >0 ? <div className="flex justify-center items-center gap-2 flex-wrap  ">
      {renderproduct}
    </div>
    : "Loading..."
  ) 
}

export default Products
