import './product.css'
export default function Product({title,price=30000,features}){
  
  return(
    <div className="Product">
    <h3>{title}</h3>
    <h5>Price:{price}</h5>
    <ul>{features.map((feature)=><li>{feature}</li>)}</ul>
    </div>
    );
}