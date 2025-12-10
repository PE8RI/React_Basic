import Product from './product.jsx';
export default function ProductTab(title){
  let styles={
    display:"flex",
    flexWrap:"wrap",
    justifyContent:"center",
    alighnItems:"center"
  }
  return(
    <div style={styles}>
    <Product title='Earbuds' idx={0}/>
    <Product title="Apple Pencil" idx={1}/>
    <Product title="iphone" idx={2}/>
    <Product title="Xbox" idx={3}/>
    </div>
  );

}