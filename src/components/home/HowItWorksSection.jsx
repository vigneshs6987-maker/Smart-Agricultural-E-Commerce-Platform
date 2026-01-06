import { Leaf, Truck, Shield } from 'lucide-react';

const HowItWorksSection = () => {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How GreenNest Works
          </h2>
          <p className="text-muted-foreground font-body text-lg">
            From farm to your doorstep in three simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-fresh rounded-full mb-4">
              <Leaf className="h-8 w-8 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Browse & Select</h3>
            <p className="text-muted-foreground font-body">
              Explore fresh produce from verified local farmers in your area
            </p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-earth rounded-full mb-4">
              <Shield className="h-8 w-8 text-secondary-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Order Securely</h3>
            <p className="text-muted-foreground font-body">
              Place your order with secure payment and real-time tracking
            </p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4">
              <Truck className="h-8 w-8 text-accent-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Fast Delivery</h3>
            <p className="text-muted-foreground font-body">
              Get fresh produce delivered to your door by trusted partners
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
