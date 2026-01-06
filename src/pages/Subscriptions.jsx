import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

const plans = [
  {
    name: 'Basic',
    price: 499,
    period: 'week',
    description: '5kg mixed vegetables',
    features: [
      '5kg seasonal vegetables',
      'Weekly delivery',
      'Fresh from local farms',
      'Cancel anytime',
    ],
  },
  {
    name: 'Family',
    price: 899,
    period: 'week',
    description: '10kg mixed vegetables & fruits',
    features: [
      '7kg seasonal vegetables',
      '3kg fresh fruits',
      'Weekly delivery',
      'Priority support',
      'Free delivery',
      'Cancel anytime',
    ],
    popular: true},
  {
    name: 'Premium',
    price: 1499,
    period: 'week',
    description: '15kg organic produce',
    features: [
      '10kg organic vegetables',
      '5kg fresh fruits',
      'Twice-weekly delivery',
      'Premium support',
      'Free delivery',
      'Exotic produce options',
      'Cancel anytime',
    ],
  },
];

const Subscriptions = () => {
  const handleSubscribe = (planName) => {
    toast.success(`Subscribed to ${planName} plan`);
  };

  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Subscribe & Save
          </h1>
          <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto">
            Get weekly deliveries of fresh produce tailored to your needs. 
            Flexible plans with no long-term commitment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative ${
                plan.popular ? 'border-2 border-primary shadow-strong' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-accent-foreground text-sm font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader className="text-center pb-8 pt-8">
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-foreground">₹{plan.price}</span>
                  <span className="text-muted-foreground font-body">/{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground font-body">{plan.description}</p>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground font-body">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className="w-full"
                  variant={plan.popular ? 'default' : 'outline'}
                  size="lg"
                  onClick={() => handleSubscribe(plan.name)}
                >
                  Subscribe Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-2">Can I cancel my subscription anytime?</h3>
                <p className="text-muted-foreground font-body">
                  Yes All our plans are flexible with no long-term commitment. You can cancel or pause your subscription anytime.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-2">How is delivery scheduled?</h3>
                <p className="text-muted-foreground font-body">
                  Deliveries are made on a fixed day of the week based on your location. You can choose your preferred delivery day during checkout.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-2">Can I customize what I receive?</h3>
                <p className="text-muted-foreground font-body">
                  Premium plan subscribers can customize their weekly box. Basic and Family plans receive a curated selection of seasonal produce.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscriptions;









