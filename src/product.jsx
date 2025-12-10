import './product.css';
import Price from './price.jsx';
export default function Product({title,idx}){
  let oldPrices=[6.78,7.89,200,100];
  let newPrices=[5.67,6.78,180,90];
  const features = [
    "High Performance",
    "Light Weight",
    "Long Battery Life",
    "Water Resistant",
  ];
  return(
    <div className="Product">
     <h4>{title}</h4>
     <p>{features[idx]}</p>
     <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]}/>
    </div>
    );
}