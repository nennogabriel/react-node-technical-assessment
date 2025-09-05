import React, { useContext} from 'react'
import './FoodItem.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../context/StoreContext';

const FoodItem = ({id,name,price,description,image}) => {

    const {cartItems,addToCart,removeFromCart,url} = useContext(StoreContext);

  return (
    <div className='food-item'>
        <div className="food-item-img-container">
            <img className='food-item-image' src={url+'/images/'+image} alt="" />
        </div>
        <div className="food-item-info">
            <div className="food-item-name-rating">
                <p>{name}</p>
                <img src={assets.rating_starts} alt="" />
            </div>
            <p className="food-item-desc">{description}</p>
            <div className="food-item-price-quantity">
                <p className="food-item-price">${price}</p>
                <div className="food-item-quantity-controls">
                    {
                        !cartItems[id] ? <button className='add-to-cart-btn' onClick={()=> addToCart(id)}>Add to Cart</button>: 
                        <div className="food-item-counter">
                            <button onClick={()=>removeFromCart(id)} className="quantity-btn remove-btn">-</button>
                            <span className="quantity-number">{cartItems[id]}</span>
                            <button onClick={()=>addToCart(id)} className="quantity-btn add-btn">+</button>
                        </div>
                    }
                </div>
            </div>
        </div>
    </div>
  )
}

export default FoodItem