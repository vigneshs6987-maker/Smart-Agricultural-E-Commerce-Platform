import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

const ProductCard = ({ _id, name, price, image, farmerId, farmerName, rating = 4.5, unit = 'kg' }) => {
  const { addItem } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem({
      id: _id,
      name,
      price,
      image,
      farmerId,
      farmerName,
      rating,
      unit,
    });
    toast.success(`${name} added to cart`);
  };

  return (
    <Link to={`/products/${_id}`}>
      <Card className="group hover:shadow-medium transition-all duration-300 overflow-hidden h-full">
        <div className="relative overflow-hidden aspect-square">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute top-2 right-2 bg-card px-2 py-1 rounded-full flex items-center space-x-1 shadow-soft">
            <Star className="h-3 w-3 fill-accent text-accent" />
            <span className="text-xs font-semibold">{rating}</span>
          </div>
        </div>

        <CardContent className="p-4">
          <h3 className="font-semibold text-foreground mb-1 line-clamp-1">{name}</h3>
          <p className="text-sm text-muted-foreground mb-2 font-body">by {farmerName}</p>
          <p className="text-lg font-bold text-primary">₹{price}<span className="text-sm font-normal text-muted-foreground">/{unit}</span></p>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <Button
            onClick={handleAddToCart}
            className="w-full group-hover:bg-primary-glow transition-colors"
            size="sm"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default ProductCard;
