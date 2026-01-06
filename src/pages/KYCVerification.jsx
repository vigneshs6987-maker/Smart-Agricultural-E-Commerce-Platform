import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Upload, FileText } from 'lucide-react';
import { toast } from 'sonner';

const KYCVerification = () => {
  const navigate = useNavigate();
  const [mobileNumber, setMobileNumber] = useState('');
  const [sendingOtp, setSendingOtp] = useState(false);

  const handleSendOtp = async () => {
    if (!mobileNumber || mobileNumber.length !== 10) {
      toast.error('Please enter a valid 10-digit mobile number');
      return;
    }

    setSendingOtp(true);

    // Simulate API call to send OTP
    setTimeout(() => {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      setSendingOtp(false);
      toast.success(`OTP sent to ${mobileNumber}`);

      // Redirect to OTP verification page with the generated OTP
      navigate('/otp-verification', {
        state: { mobileNumber, generatedOtp: otp }
      });
    }, 1000); // Simulate 1 second delay for immediate sending
  };

  const handleVerifyOtp = () => {
    if (otp.length !== 6) {
      toast.error('Please enter complete OTP');
      return;
    }

    setVerifyingOtp(true);

    // Simulate OTP verification
    setTimeout(() => {
      if (otp === generatedOtp) {
        setOtpVerified(true);
        setVerifyingOtp(false);
        toast.success('Mobile number verified successfully!');
        setTimeout(() => {
          navigate('/profile');
        }, 1500);
      } else {
        setVerifyingOtp(false);
        toast.error('Invalid OTP. Please try again.');
      }
    }, 1000);
  };

  const handleResendOtp = () => {
    if (resendTimer > 0) return;
    handleSendOtp();
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">KYC Verification</CardTitle>
            <CardDescription className="font-body">
              Upload your documents to verify your account and start using all features
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Mobile Number Input */}
            <div className="space-y-2">
              <Label htmlFor="mobileNumber">Mobile Number</Label>
              <Input
                id="mobileNumber"
                type="tel"
                placeholder="Enter 10-digit mobile number"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                maxLength={10}
              />
            </div>

            {/* Send OTP Button */}
            <Button
              onClick={handleSendOtp}
              disabled={sendingOtp || mobileNumber.length !== 10}
              className="w-full"
            >
              {sendingOtp ? 'Sending OTP...' : 'Send OTP'}
            </Button>

            {/* Cancel Button */}
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/profile')}
              className="w-full"
            >
              Cancel
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default KYCVerification;









