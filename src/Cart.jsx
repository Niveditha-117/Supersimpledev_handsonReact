const Cart = () => {
  const productCost = 10 + 16;
  const shippingCost = 5;
  return (
    <div>
      <p>Cotton Socks</p>
      <p>Price: $10</p>
      <button>Add to Cart</button>
      {console.log(productCost)}
      <p>Product Cost: $ {productCost}</p>
      <p>Shipping Cost: $ {shippingCost}</p>
      <p>Total Cost: $ {productCost + shippingCost}</p>
      <button>Place your Order</button>
    </div>
  );
};

export default Cart;
