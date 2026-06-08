export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export const getCart = (): CartItem[] => {
  if (typeof window === "undefined") return [];
  const cart = localStorage.getItem("tahufresh_cart");
  return cart ? JSON.parse(cart) : [];
};

export const saveCart = (cart: CartItem[]) => {
  if (typeof window === "undefined") return;
  localStorage.setItem("tahufresh_cart", JSON.stringify(cart));
};

export const addToCartStorage = (product: { id: number; name: string; price: string; image: string }) => {
  const currentCart = getCart();
  const existingItem = currentCart.find((item) => item.id === product.id);
  
  // Parse price "Rp 12.000" to number 12000
  const numericPrice = parseInt(product.price.replace(/[^0-9]/g, ""));

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    currentCart.push({
      id: product.id,
      name: product.name,
      price: numericPrice,
      quantity: 1,
      image: product.image,
    });
  }
  saveCart(currentCart);
  return currentCart.reduce((sum, item) => sum + item.quantity, 0);
};
