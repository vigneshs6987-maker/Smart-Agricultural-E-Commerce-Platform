import { Leaf, Users, Heart, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-fresh text-primary-foreground py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About GreenNest
          </h1>
          <p className="text-lg md:text-xl opacity-90 font-body">
            Bridging the gap between local farmers and conscious consumers for a sustainable future
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-muted-foreground font-body text-lg leading-relaxed mb-4">
                GreenNest w with a simple yet powerful vision, 
                organic produce accessible to everyone while supporting local farmers and 
                reducing our environmental footprint.
              </p>
              <p className="text-muted-foreground font-body text-lg leading-relaxed">
                We believe in building a community where farmers get fair prices for their hard work, 
                and consumers get access to the freshest produce without intermediaries.
              </p>
            </div>
            <img
              src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800"
              alt="Farm landscape"
              className="rounded-lg shadow-strong w-full h-[400px] object-cover"
            />
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="bg-gradient-fresh p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Sustainability</h3>
                <p className="text-muted-foreground font-body">
                  Supporting eco-friendly farming practices and reducing food miles
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="bg-gradient-earth p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-secondary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Community</h3>
                <p className="text-muted-foreground font-body">
                  Building strong relationships between farmers and consumers
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="bg-accent p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Quality</h3>
                <p className="text-muted-foreground font-body">
                  Ensuring only the freshest, highest quality produce reaches your table
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-12">Our Impact</h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <p className="text-4xl font-bold text-primary mb-2">1000+</p>
              <p className="text-muted-foreground font-body">Happy Customers</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">50+</p>
              <p className="text-muted-foreground font-body">Partner Farmers</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">5000+</p>
              <p className="text-muted-foreground font-body">Orders Delivered</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">98%</p>
              <p className="text-muted-foreground font-body">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;


