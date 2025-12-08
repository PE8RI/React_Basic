import Product from './product.jsx';
export default function ProductTab(){
  const features = [
    "High Performance",
    "Light Weight",
    "Long Battery Life",
    "Water Resistant",
    "Fast Charging"
  ];
  return(
    <>
    <Product title="iphone" price={50000} features={features}/>
    <Product title="samsung" price={60000} features={features}/>
    <Product title="Nothing" features={features}/>
    </>
  );

}