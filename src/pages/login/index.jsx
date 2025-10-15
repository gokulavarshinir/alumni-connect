import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginHeader from './components/LoginHeader';
import LoginForm from './components/LoginForm';
import TrustSignals from './components/TrustSignals';

const LoginPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/home');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      {/* Main Container */}
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left Side - Login Form */}
        <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-md space-y-8">
            <LoginHeader />
            <LoginForm />
          </div>
        </div>

        {/* Right Side - Trust Signals & Branding */}
        <div className="flex-1 bg-muted/30 p-6 lg:p-12 flex items-center justify-center">
          <div className="w-full max-w-lg">
            <div className="mb-8">
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4">
                Join the Professional Network
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Connect with alumni from your institution, discover career opportunities, 
                collaborate on projects, and access AI-powered career guidance.
              </p>
            </div>

            <TrustSignals />

            {/* Testimonial */}
            <div className="mt-8 p-6 bg-card border border-border rounded-lg">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">SJ</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground italic mb-2">
                    "Alumni Connect helped me find my dream job through networking 
                    with senior alumni. The AI career guidance was incredibly helpful!"
                  </p>
                  <div className="text-xs">
                    <span className="font-medium text-foreground">Sarah Johnson</span>
                    <span className="text-muted-foreground"> • Class of 2022</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile-only bottom section */}
      <div className="lg:hidden bg-card border-t border-border p-6">
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            Secure • Trusted by 50,000+ Alumni • GDPR Compliant
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;