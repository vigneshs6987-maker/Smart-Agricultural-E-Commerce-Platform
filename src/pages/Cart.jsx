import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useMemo } from 'react';
import { toast } from 'sonner';

// Sub-component for an empty cart
const EmptyCart = () => (
  <div className="min-h-screen bg-background flex items-center justify-center px-4">
    <div className="text-center">
      <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-4" />
      <h2 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h2>
      <p className="text-muted-foreground font-body mb-6">
        Add some fresh produce to get started
      </p>
      <Link to="/products">
        <Button>Browse Products</Button>
      </Link>
    </div>
  </div>
);

// Sub-component for a single cart item
const CartItem = ({ item, onUpdateQuantity, onRemoveItem }) => (
  <div className="flex items-center space-x-4">
    <img
      src={item.image}
      alt={item.name}
      className="w-20 h-20 object-cover rounded-lg"
    />
    <div className="flex-1">
      <h4 className="font-semibold text-foreground">{item.name}</h4>
      <p className="text-sm text-muted-foreground font-body">
        ₹{item.price} each
      </p>
    </div>
    <div className="flex items-center space-x-2">
      <Button
        size="sm"
        variant="outline"
        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
      >
        <Minus className="h-4 w-4" />
      </Button>
      <span className="w-8 text-center font-semibold">{item.quantity}</span>
      <Button
        size="sm"
        variant="outline"
        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
    <p className="font-bold text-foreground w-20 text-right">
      ₹{(item.price * item.quantity).toFixed(2)}
    </p>
    <Button
      size="sm"
      variant="ghost"
      onClick={() => onRemoveItem(item.id)}
      className="text-destructive hover:text-destructive"
    >
      <Trash2 className="h-4 w-4" />
    </Button>
  </div>
);

// Sub-component for a farmer's section in the cart
const FarmerCartSection = ({ farmerName, items, onUpdateQuantity, onRemoveItem }) => (
  <Card>
    <CardContent className="p-6">
      <h3 className="font-semibold text-foreground mb-4 flex items-center">
        From {farmerName}
      </h3>
      <div className="space-y-4">
        {items.map((item) => (
          <CartItem
            key={`${item.farmerId}-${item.id}`}
            item={item}
            onUpdateQuantity={onUpdateQuantity}
            onRemoveItem={onRemoveItem}
          />
        ))}
      </div>
    </CardContent>
  </Card>
);

// Sub-component for the order summary
const OrderSummary = ({ itemCount, total, onCheckout }) => (
  <Card className="sticky top-20">
    <CardContent className="p-6">
      <h3 className="font-semibold text-foreground text-lg mb-4">Order Summary</h3>
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-muted-foreground font-body">
          <span>Items ({itemCount})</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-muted-foreground font-body">
          <span>Delivery</span>
          <span className="text-primary">FREE</span>
        </div>
      </div>
      <div className="border-t border-border pt-4 mb-6">
        <div className="flex justify-between font-bold text-foreground text-lg">
          <span>Total</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
      </div>
      <Button onClick={onCheckout} className="w-full" size="lg">
        Proceed to Checkout
      </Button>
      <Link to="/products">
        <Button variant="outline" className="w-full mt-2">
          Continue Shopping
        </Button>
      </Link>
    </CardContent>
  </Card>
);

const Cart = () => {
  const { items, updateQuantity, removeItem, total, itemCount } = useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login to view your cart');
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const handleCheckout = () => {
    navigate('/checkout');
  };

  const itemsByFarmer = useMemo(() => {
    return items.reduce((acc, item) => {
      if (!acc[item.farmerId]) {
        acc[item.farmerId] = {
          farmerName: item.farmerName,
          items: [],
        };
      }
      acc[item.farmerId].items.push(item);
      return acc;
    }, {});
  }, [items]);

  if (items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
          Shopping Cart
        </h1>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {Object.entries(itemsByFarmer).map(([farmerId, { farmerName, items }]) => (
              <FarmerCartSection
                key={farmerId}
                farmerName={farmerName}
                items={items}
                onUpdateQuantity={updateQuantity}
                onRemoveItem={removeItem}
              />
            ))}
          </div>
          <div className="lg:col-span-1">
            <OrderSummary
              itemCount={itemCount}
              total={total}
              onCheckout={handleCheckout}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
