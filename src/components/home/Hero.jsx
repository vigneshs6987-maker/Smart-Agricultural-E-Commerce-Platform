import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-farm.jpg';

const Hero = () => {
  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-hero backdrop-blur-[2px]" />
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
          Fresh From Farm <br />
          <span className="text-primary">To Your Table</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 font-body max-w-2xl mx-auto">
          Connect directly with local farmers for the freshest, most sustainable produce. 
          Supporting communities, one harvest at a time.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/products">
            <Button size="lg" className="text-lg px-8">
              Shop Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link to="/signup">
            <Button size="lg" variant="outline" className="text-lg px-8">
              Become a Partner
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
