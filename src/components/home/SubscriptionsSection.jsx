import { Button } from '@/components/ui/button';

const SubscriptionsSection = () => {
  return (
    <section id="subscriptions" className="py-16 px-4 bg-gradient-fresh text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Subscribe & Save
        </h2>
        <p className="text-lg mb-8 opacity-90 font-body">
          Get weekly deliveries of fresh produce tailored to your needs. Flexible plans with no commitment.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-card text-foreground rounded-lg p-6 shadow-medium">
            <h3 className="text-xl font-semibold mb-2">Basic</h3>
            <p className="text-3xl font-bold mb-4">₹499<span className="text-sm font-normal">/week</span></p>
            <p className="font-body mb-4">5kg mixed vegetables</p>
            <Button variant="outline" className="w-full">Subscribe</Button>
          </div>
          <div className="bg-card text-foreground rounded-lg p-6 shadow-strong border-2 border-accent">
            <div className="inline-block bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full mb-2">Popular</div>
            <h3 className="text-xl font-semibold mb-2">Family</h3>
            <p className="text-3xl font-bold mb-4">₹899<span className="text-sm font-normal">/week</span></p>
            <p className="font-body mb-4">10kg mixed vegetables & fruits</p>
            <Button className="w-full">Subscribe</Button>
          </div>
          <div className="bg-card text-foreground rounded-lg p-6 shadow-medium">
            <h3 className="text-xl font-semibold mb-2">Premium</h3>
            <p className="text-3xl font-bold mb-4">₹1499<span className="text-sm font-normal">/week</span></p>
            <p className="font-body mb-4">15kg organic produce</p>
            <Button variant="outline" className="w-full">Subscribe</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SubscriptionsSection;
