import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { toast } from 'sonner';

const OTPVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [otp, setOtp] = useState('');
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);

  // Get data from navigation state
  const { mobileNumber, generatedOtp } = location.state || {};

  useEffect(() => {
    if (!mobileNumber || !generatedOtp) {
      // If no data, redirect back to KYC verification
      navigate('/kyc-verification');
      return;
    }

    // Start countdown timer
    const timer = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [mobileNumber, generatedOtp, navigate]);

  const handleVerifyOtp = () => {
    if (otp.length !== 6) {
      toast.error('Please enter complete OTP');
      return;
    }

    setVerifyingOtp(true);

    // Simulate OTP verification
    setTimeout(() => {
      if (otp === generatedOtp) {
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

    // Simulate resending OTP
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    toast.success(`OTP resent to ${mobileNumber}`);
    setResendTimer(30);

    // Update the generated OTP in navigation state
    navigate('/otp-verification', {
      state: { mobileNumber, generatedOtp: newOtp },
      replace: true
    });
  };

  const handleBack = () => {
    navigate('/kyc-verification', { replace: true });
  };

  if (!mobileNumber) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-md mx-auto">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Verify Your Mobile</CardTitle>
            <CardDescription className="font-body">
              We've sent a 6-digit OTP to {mobileNumber}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label className="text-center block">Enter OTP</Label>
              <InputOTP
                value={otp}
                onChange={setOtp}
                maxLength={6}
                className="justify-center"
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>

            <div className="space-y-4">
              <Button
                onClick={handleVerifyOtp}
                disabled={verifyingOtp || otp.length !== 6}
                className="w-full"
              >
                {verifyingOtp ? 'Verifying...' : 'Verify OTP'}
              </Button>

              <Button
                variant="outline"
                onClick={handleResendOtp}
                disabled={resendTimer > 0}
                className="w-full"
              >
                {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : 'Resend OTP'}
              </Button>

              <Button
                variant="ghost"
                onClick={handleBack}
                className="w-full"
              >
                Change Mobile Number
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OTPVerification;
