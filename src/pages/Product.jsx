import React, { useContext } from 'react'
import {ShopContext} from "../context/ShopContext";
import {useParams} from 'react-router-dom'
import Breadcrums from '../components/Breadcrums/Breadcrums';
import ProductDisplay from '../components/ProductDisplay/ProductDisplay';
import Description from '../components/Description/Description';
import RelatedProduct from '../components/RelatedProduct/RelatedProduct';

export default function Product() {
  const {all_product} = useContext(ShopContext);
  const {productId} = useParams();
  const product = all_product.find((e) => e.id == productId)
  console.log(product);
  return (
    <div>
      <Breadcrums product={product} />
      <ProductDisplay product={product} />
      <Description product={product}/>
      <RelatedProduct product={product}/>
    </div>
  )
}
