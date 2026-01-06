import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Mail, Shield, Leaf, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BackButton } from '@/components/BackButton';

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <BackButton to="/" />
        
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            My Profile
          </h1>
          <p className="text-muted-foreground font-body">
            Manage your account information
          </p>
        </div>

        <div className="grid gap-6">
          {/* Profile Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <div className="bg-gradient-fresh p-2 rounded-lg">
                  <Leaf className="h-5 w-5 text-primary-foreground" />
                </div>
                <span>Account Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3">
                <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground font-body">Full Name</p>
                  <p className="font-semibold text-foreground">{user.name}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground font-body">Email</p>
                  <p className="font-semibold text-foreground">{user.email}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Shield className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground font-body">Role</p>
                  <p className="font-semibold text-foreground capitalize">{user.role}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* KYC Status */}
          {user.role !== 'customer' && (
            <Card>
              <CardHeader>
                <CardTitle>KYC Verification Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground mb-1">Current Status</p>
                    <Badge className={user.kycVerified ? 'bg-primary text-primary-foreground' : 'bg-accent text-accent-foreground'}>
                      {user.kycVerified ? 'VERIFIED' : 'PENDING'}
                    </Badge>
                  </div>

                  {!user.kycVerified && (
                    <Link to="/kyc-verification">
                      <Button size="sm">
                        Complete KYC
                      </Button>
                    </Link>
                  )}
                </div>

                {user.kycVerified && (
                  <div className="bg-primary/10 border border-primary rounded-lg p-4">
                    <p className="text-sm text-foreground font-body">
                      ✓ Your account is verified and ready to use all features
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Add Product Button for Farmers */}
          {user.role === 'farmer' && (
            <Card>
              <CardHeader>
                <CardTitle>Product Management</CardTitle>
              </CardHeader>
              <CardContent>
                <Link to="/farmer/add-product">
                  <Button className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Product
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}


        </div>
      </div>
    </div>
  );
};

export default Profile;









