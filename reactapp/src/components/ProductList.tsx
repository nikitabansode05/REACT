import { useEffect, useState } from 'react';
import ProductsService from "../services/ProductService";

function ProductList() {
  const [products, setProducts]=useState([]);
  //fetch rest api data

  useEffect(()=>{
      ProductsService.getAllProducts().then(data=>{
      setProducts(data);
    })
  },[]);

  return (
    <>
    <div>
        <h2>App Products from REST API</h2>
         <p> count= {products.length}</p>
        {products.map(product => (<p>{product.name}</p>))}
    </div>
    </>
  )
}

export default ProductList;