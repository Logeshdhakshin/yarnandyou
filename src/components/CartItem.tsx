'use client';

import { CartItem as CartItemType } from '@/types';
import { useCart } from '@/context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { dispatch } = useCart();

  const updateQuantity = (quantity: number) => {
    if (quantity <= 0) {
      dispatch({ type: 'REMOVE_ITEM', productId: item.product.id });
    } else {
      dispatch({ type: 'UPDATE_QUANTITY', productId: item.product.id, quantity });
    }
  };

  const removeItem = () => {
    dispatch({ type: 'REMOVE_ITEM', productId: item.product.id });
  };

  return (
    <div className="flex items-center space-x-4 border-b border-gray-200 py-4">
      <img
        src={item.product.image}
        alt={item.product.name}
        className="w-16 h-16 object-cover rounded"
        onError={(e) => {
          e.currentTarget.src = '/images/placeholder.jpg';
        }}
      />
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900">{item.product.name}</h3>
        <p className="text-gray-600">${item.product.price}</p>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => updateQuantity(item.quantity - 1)}
          className="bg-gray-200 text-gray-700 px-2 py-1 rounded"
        >
          -
        </button>
        <span className="text-gray-900">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.quantity + 1)}
          className="bg-gray-200 text-gray-700 px-2 py-1 rounded"
        >
          +
        </button>
      </div>
      <div className="text-lg font-semibold text-gray-900">
        ${(item.product.price * item.quantity).toFixed(2)}
      </div>
      <button
        onClick={removeItem}
        className="text-red-600 hover:text-red-800"
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;