import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { apiService } from '@/services/api';
import { toast } from 'sonner';

// Sub-component for the delivery details form
const DeliveryDetailsForm = ({ formData, onFormChange }) => (
  <Card>
    <CardHeader>
      <CardTitle>Delivery Details</CardTitle>
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => onFormChange({ ...formData, name: e.target.value })}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number</Label>
        <Input
          id="phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => onFormChange({ ...formData, phone: e.target.value })}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="address">Address</Label>
        <Input
          id="address"
          value={formData.address}
          onChange={(e) => onFormChange({ ...formData, address: e.target.value })}
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            value={formData.city}
            onChange={(e) => onFormChange({ ...formData, city: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="pincode">Pincode</Label>
          <Input
            id="pincode"
            value={formData.pincode}
            onChange={(e) => onFormChange({ ...formData, pincode: e.target.value })}
            required
          />
        </div>
      </div>
    </CardContent>
  </Card>
);

// Sub-component for the order summary card
const OrderSummaryCard = ({ items, total }) => (
  <Card>
    <CardHeader>
      <CardTitle>Order Summary</CardTitle>
    </CardHeader>
    <CardContent className="space-y-4">
      {items.map((item) => (
        <div key={item.id} className="flex justify-between">
          <div>
            <p className="font-semibold text-foreground">{item.name}</p>
            <p className="text-sm text-muted-foreground font-body">
              Qty: {item.quantity} × ₹{item.price}
            </p>
          </div>
          <p className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</p>
        </div>
      ))}
      <div className="border-t border-border pt-4 space-y-2">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Delivery</span>
          <span className="text-primary">FREE</span>
        </div>
        <div className="flex justify-between font-bold text-foreground text-lg pt-2 border-t border-border">
          <span>Total</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
      </div>
    </CardContent>
  </Card>
);

const Checkout = () => {
  const { items, total, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
  });

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login to checkout');
      navigate('/login');
    } else if (items.length === 0) {
      toast.error('Your cart is empty');
      navigate('/cart');
    }
  }, [isAuthenticated, user, items, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const orderData = {
        items: items.map(item => ({
          product: item.id,
          quantity: item.quantity,
        })),
        deliveryAddress: formData,
        paymentMethod: 'cod', // Default to cash on delivery, can be updated later
      };

      await apiService.createOrder(orderData);
      clearCart();
      toast.success('Order placed successfully');
      navigate('/orders');
    } catch (error) {
      console.error('Order placement error:', error);
      toast.error('Failed to place order. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
          Checkout
        </h1>
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <DeliveryDetailsForm formData={formData} onFormChange={setFormData} />
          </div>
          <div className="space-y-6">
            <OrderSummaryCard items={items} total={total} />
            <Button type="submit" className="w-full" size="lg" disabled={isProcessing}>
              {isProcessing ? 'Processing...' : 'Place Order'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
