import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Clock, CheckCircle, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const DeliveryDashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [availability, setAvailability] = useState('full-time');
  const [isAvailable, setIsAvailable] = useState(true);
  const [deliveries, setDeliveries] = useState([
    {
      id: '1',
      orderId: 'ORD-001',
      customerName: 'Rajesh Kumar',
      address: '123 Main St, Green City',
      items: ['Tomatoes (2kg)', 'Carrots (1kg)'],
      status: 'pending',
      amount: 150,
    },
    {
      id: '2',
      orderId: 'ORD-002',
      customerName: 'Priya Sharma',
      address: '456 Park Ave, Green City',
      items: ['Spinach (1 bundle)', 'Onions (2kg)'],
      status: 'in-transit',
      amount: 120,
    },
  ]);

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login to access delivery dashboard');
      navigate('/login');
      return;
    }
    
    if (user?.role !== 'delivery') {
      toast.error('Access denied. Delivery partners only.');
      navigate('/');
      return;
    }
    
    if (!user?.kycVerified) {
      toast.error('Please complete KYC verification to start deliveries');
      navigate('/kyc-verification');
    }
  }, [isAuthenticated, user, navigate]);

  const updateDeliveryStatus = (id, status) => {
    setDeliveries(deliveries.map(d => d.id === id ? { ...d, status } : d));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-accent" />;
      case 'in-transit':
        return <Package className="h-5 w-5 text-primary" />;
      case 'delivered':
        return <CheckCircle className="h-5 w-5 text-primary" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'text-accent';
      case 'in-transit':
        return 'text-primary';
      case 'delivered':
        return 'text-primary';
    }
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Delivery Dashboard
          </h1>
          <p className="text-muted-foreground font-body">
            Manage your deliveries and availability
          </p>
        </div>

        {/* Availability Settings */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Availability Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="available" className="flex flex-col space-y-1">
                <span className="font-semibold">Available for Deliveries</span>
                <span className="text-sm text-muted-foreground font-body">
                  Toggle your availability status
                </span>
              </Label>
              <Switch
                id="available"
                checked={isAvailable}
                onCheckedChange={setIsAvailable}
              />
            </div>

            <div className="space-y-2">
              <Label>Working Hours</Label>
              <div className="flex gap-2">
                <Button
                  variant={availability === 'full-time' ? 'default' : 'outline'}
                  onClick={() => setAvailability('full-time')}
                >
                  Full-Time
                </Button>
                <Button
                  variant={availability === 'part-time' ? 'default' : 'outline'}
                  onClick={() => setAvailability('part-time')}
                >
                  Part-Time
                </Button>
              </div>
              <p className="text-sm text-muted-foreground font-body">
                {availability === 'full-time' 
                  ? 'Available 8 hours per day' 
                  : 'Available 4 hours per day'}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Assigned Deliveries */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Assigned Deliveries</h2>
          
          {deliveries.map((delivery) => (
            <Card key={delivery.id}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3">
                    {getStatusIcon(delivery.status)}
                    <div>
                      <p className="font-semibold text-foreground">{delivery.orderId}</p>
                      <p className={`text-sm capitalize ${getStatusColor(delivery.status)}`}>
                        {delivery.status.replace('-', ' ')}
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-foreground">₹{delivery.amount}</p>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-start space-x-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">{delivery.customerName}</p>
                      <p className="text-sm text-muted-foreground font-body">{delivery.address}</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-1">Items:</p>
                    <ul className="text-sm text-muted-foreground font-body list-disc list-inside">
                      {delivery.items.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex gap-2">
                  {delivery.status === 'pending' && (
                    <Button
                      onClick={() => updateDeliveryStatus(delivery.id, 'in-transit')}
                      size="sm"
                      className="flex-1"
                    >
                      Start Delivery
                    </Button>
                  )}
                  {delivery.status === 'in-transit' && (
                    <Button
                      onClick={() => updateDeliveryStatus(delivery.id, 'delivered')}
                      size="sm"
                      className="flex-1"
                    >
                      Mark as Completed
                    </Button>
                  )}
                  {delivery.status === 'delivered' && (
                    <Button variant="outline" size="sm" className="flex-1" disabled>
                      Completed
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DeliveryDashboard;








