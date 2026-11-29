import { createContext, useState } from "react";
import { useEffect } from "react";

export  const AppContext = createContext();

function AppProvider({children}){
   
    const [search, setSearch] = useState("");
    const [cart, setCart] = useState([]);
    

const addToCart = (product) => {
  const existingProduct = cart.find((item) =>{
    return  item.id === product._id
  } 
  );

  if (existingProduct) {

    const updatedCart = cart.map((item) => {
      if (item.id === product._id) {
        return {
          ...item,
          quantity: item.quantity + 1,
        };
      }

      return item;
    });

    setCart(updatedCart);

  } else {

    setCart([
      ...cart,
      {
        ...product,
        quantity: 1,
      },
    ]);
  
  }
};
    const totalPrice = cart.reduce((total, item)=>{
        return total + item.productPrice * item.quantity;
      }, 0);

    
const quantityInc = (id)=>{
    setCart(
      cart.map((item)=>{
        if(item._id === id){
       return (  
          { ...item,
            quantity: item.quantity + 1
          } )
        }
       return item;
      })
    )
}

const quantityDec = (id)=>{
    
  setCart(
    cart.map((item)=>{
      if(item._id === id && item.quantity > 1){
        return(
          {
            ...item,
            quantity: item.quantity - 1
          }
            )
      }
      return item;
    })
  )
}

const [selectedProduct, setSelectedProduct] = useState(null);

const buyProduct = (product) => {
  setSelectedProduct({
    ...product,
    quantity: 1
  });
};


const buyTotal = selectedProduct
  ? selectedProduct.productPrice * selectedProduct.quantity
  : 0;



      
    return(
        <AppContext.Provider value={{
            search,
            setSearch,
            cart,
            setCart,
            addToCart,
            quantityInc,
            quantityDec,
            totalPrice,
            buyProduct,
            selectedProduct,
            buyTotal,
           
        }}
        >
            {children}
            </AppContext.Provider>
    )
}


export default  AppProvider;