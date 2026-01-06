import { useState, useEffect } from 'react';
import { Package, Truck, CheckCircle2, MapPin, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { BackButton } from '@/components/BackButton';
import { apiService } from '@/services/api';
import { useToast } from '@/hooks/use-toast';

const DeliveryTracking = () => {
  const [orderId, setOrderId] = useState('');
  const [delivery, setDelivery] = useState(null);
  const [statusHistory, setStatusHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  // TODO: Implement real-time updates with WebSocket or polling
  useEffect(() => {
    if (!delivery) return;

    // For now, we'll poll for updates every 30 seconds
    const interval = setInterval(async () => {
      try {
        const response = await apiService.request(`/deliveries/${delivery._id}`);
        setDelivery(response.delivery);
        setStatusHistory(response.statusHistory || []);
      } catch (error) {
        console.error('Error updating delivery status:', error);
      }
    }, 30000); // Poll every 30 seconds

    return () => clearInterval(interval);
  }, [delivery?._id]);

  const handleTrack = async () => {
    if (!orderId.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter an order ID',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    try {
      // Fetch delivery by order_id using backend API
      const response = await apiService.request(`/deliveries/order/${orderId.trim()}`);

      if (!response.delivery) {
        toast({
          title: 'Not Found',
          description: 'No delivery found for this order ID',
          variant: 'destructive',
        });
        return;
      }

      setDelivery(response.delivery);
      setStatusHistory(response.statusHistory || []);
    } catch (error) {
      console.error('Error tracking delivery:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to track delivery',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
      case 'assigned':
        return <Package className="h-5 w-5" />;
      case 'picked_up':
        return <MapPin className="h-5 w-5" />;
      case 'in_transit':
        return <Truck className="h-5 w-5" />;
      case 'delivered':
        return <CheckCircle2 className="h-5 w-5" />;
      default:
        return <Package className="h-5 w-5" />;
    }
  };

  const getStatusLabel = (status) => {
    return status
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const isStatusCompleted = (status) => {
    if (!delivery) return false;
    const statusOrder = ['pending', 'assigned', 'picked_up', 'in_transit', 'delivered'];
    const currentIndex = statusOrder.indexOf(delivery.status);
    const stepIndex = statusOrder.indexOf(status);
    return stepIndex <= currentIndex;
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <BackButton to="/" />
        
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
          Track Your Delivery
        </h1>

        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex gap-4">
              <Input
                placeholder="Enter Order ID"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className="flex-1"
              />
              <Button onClick={handleTrack}>Track Order</Button>
            </div>
          </CardContent>
        </Card>

        {loading && (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {delivery && !loading && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Delivery Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Order ID</p>
                  <p className="font-semibold">{delivery.order_id}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Customer</p>
                  <p className="font-semibold">{delivery.customer_name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Delivery Address</p>
                  <p className="font-semibold">{delivery.customer_address}</p>
                </div>
                {delivery.driver_name && (
                  <div>
                    <p className="text-sm text-muted-foreground">Driver</p>
                    <p className="font-semibold">{delivery.driver_name}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-muted-foreground">Current Status</p>
                  <p className="font-semibold text-primary">
                    {getStatusLabel(delivery.status)}
                  </p>
                </div>
                {delivery.estimated_delivery && (
                  <div>
                    <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                    <p className="font-semibold">
                      {new Date(delivery.estimated_delivery).toLocaleString()}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Delivery Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {statusHistory.length > 0 ? (
                    statusHistory.map((status, index) => (
                      <div key={status.id} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-primary text-primary-foreground">
                            {getStatusIcon(status.status)}
                          </div>
                          {index < statusHistory.length - 1 && (
                            <div className="w-0.5 h-12 bg-primary" />
                          )}
                        </div>
                        <div className="flex-1 pb-8">
                          <h3 className="font-semibold text-foreground">
                            {getStatusLabel(status.status)}
                          </h3>
                          {status.description && (
                            <p className="text-sm text-muted-foreground mt-1">
                              {status.description}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(status.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground text-center py-4">
                      No status updates yet
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeliveryTracking;









