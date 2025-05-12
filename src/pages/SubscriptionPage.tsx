
import React from 'react';
import { Check } from 'lucide-react';
import HeaderBar from '@/components/HeaderBar';
import NavBar from '@/components/NavBar';

const SubscriptionPage = () => {
  return (
    <div className="pb-20">
      <HeaderBar showBackButton title="Subscription" />
      
      <div className="flex-1 p-6">
        <div className="flex flex-col items-center">
          <div className="flex items-center justify-center w-16 h-16 mb-4">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="32" r="30" fill="#E0F7FA" stroke="#10B981" strokeWidth="4"/>
              <path d="M32 16V48M16 32H48" stroke="#10B981" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          </div>
          
          <h2 className="text-xl font-bold mb-2">Subscription</h2>
          <p className="text-center text-gray-600 mb-8">
            No more limit! Track your meds and empower your wellness journey
          </p>
          
          <div className="w-full bg-white rounded-lg shadow-sm p-5 mb-6">
            <div className="flex items-center mb-4">
              <div className="flex-1">
                <div className="text-sm text-gray-500">Monthly</div>
                <div className="text-lg font-bold">IDR 10,000/month</div>
              </div>
              <div className="w-5 h-5 rounded-full border-2 border-medifinder-primary flex items-center justify-center">
                <div className="w-3 h-3 bg-medifinder-primary rounded-full"></div>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="flex-1">
                <div className="text-sm text-gray-500">Yearly</div>
                <div className="text-lg font-bold">IDR 100,000/year</div>
              </div>
              <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
            </div>
          </div>
          
          <div className="w-full">
            <p className="font-semibold mb-3">With Premium, you can:</p>
            
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="w-5 h-5 rounded-full bg-medifinder-primary text-white flex items-center justify-center mr-3">
                  <Check size={14} />
                </div>
                <span>Add unlimited reminders</span>
              </div>
              
              <div className="flex items-center">
                <div className="w-5 h-5 rounded-full bg-medifinder-primary text-white flex items-center justify-center mr-3">
                  <Check size={14} />
                </div>
                <span>Free consultation with pharmacist</span>
              </div>
              
              <div className="flex items-center">
                <div className="w-5 h-5 rounded-full bg-medifinder-primary text-white flex items-center justify-center mr-3">
                  <Check size={14} />
                </div>
                <span>Unlock greater discount in every shop</span>
              </div>
              
              <div className="flex items-center">
                <div className="w-5 h-5 rounded-full bg-medifinder-primary text-white flex items-center justify-center mr-3">
                  <Check size={14} />
                </div>
                <span>Customize your medication plan reminder</span>
              </div>
            </div>
          </div>
          
          <button className="w-full medifinder-btn mt-8">
            Subscribe for IDR 100,000/year →
          </button>
        </div>
      </div>
      
      <NavBar />
    </div>
  );
};

export default SubscriptionPage;
