import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, MapPin, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { apiService } from '@/services/api';



const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;

      try {
        const data = await apiService.getOrders();
        setOrders(data || []);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-accent text-accent-foreground';
      case 'confirmed':
        return 'bg-primary/20 text-primary';
      case 'in-transit':
        return 'bg-primary text-primary-foreground';
      case 'delivered':
        return 'bg-primary text-primary-foreground';
    }
  };

  const handleTrackOrder = (orderId) => {
    navigate(`/delivery/tracking?orderId=${orderId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-16">
            <p className="text-muted-foreground font-body text-lg">Loading orders...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            My Orders
          </h1>
          <p className="text-muted-foreground font-body">
            Track your orders and view purchase history
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground font-body text-lg">
              No orders found. Start shopping to see your orders here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Card key={order._id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="font-bold text-foreground text-lg">{order._id}</p>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground font-body mt-1">
                        <Clock className="h-4 w-4" />
                        <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <Badge className={getStatusColor(order.status || 'pending')}>
                      {(order.status || 'pending').replace('-', ' ').toUpperCase()}
                    </Badge>
                  </div>

                  <div className="space-y-2 mb-4">
                    {order.items?.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-foreground font-body">
                          {item.product?.name || 'Unknown Product'} × {item.quantity}
                        </span>
                        <span className="text-muted-foreground font-body">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border pt-4 mb-4">
                    <div className="flex justify-between font-bold text-foreground">
                      <span>Total</span>
                      <span>₹{order.totalAmount?.toFixed(2) || '0.00'}</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-2 text-sm text-muted-foreground font-body mb-4">
                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>{order.deliveryAddress ? `${order.deliveryAddress.street}, ${order.deliveryAddress.city}, ${order.deliveryAddress.zipCode}` : 'Address not available'}</span>
                  </div>

                  {(order.status === 'in-transit' || order.status === 'confirmed') && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => handleTrackOrder(order._id)}
                    >
                      <Package className="h-4 w-4 mr-2" />
                      Track Order
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;








