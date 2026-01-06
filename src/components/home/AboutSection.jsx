import { Users, Leaf } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="py-16 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              About GreenNest
            </h2>
            <p className="text-muted-foreground font-body text-lg mb-4">
              GreenNest is more than just a marketplace - we're a community connecting conscious consumers
              with local farmers who grow with care and sustainability.
            </p>
            <p className="text-muted-foreground font-body text-lg mb-6">
              Our mission is to make fresh, organic produce accessible to everyone while supporting
              local agriculture and reducing food miles.
            </p>
            <div className="flex items-center space-x-2 text-primary mb-4">
              <Users className="h-6 w-6" />
              <span className="font-semibold text-lg">1000+ Happy Customers</span>
            </div>
            <div className="flex items-center space-x-2 text-secondary mb-4">
              <Leaf className="h-6 w-6" />
              <span className="font-semibold text-lg">50+ Partner Farmers</span>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800"
              alt="Farmer in field"
              className="rounded-lg shadow-strong w-full h-[400px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
