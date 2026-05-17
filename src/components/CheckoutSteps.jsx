import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
  const steps = [
    { name: 'Login', link: '/login', active: step1, completed: step2 },
    { name: 'Shipping', link: '/shipping', active: step2, completed: step3 },
    { name: 'Payment', link: '/payment', active: step3, completed: step4 },
    { name: 'Review', link: '/placeorder', active: step4, completed: false },
  ];

  return (
    <div className="w-full mb-12">
      <div className="flex justify-between items-center relative">
        {/* Background Line */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-px bg-secondary -z-10"></div>
        
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center relative bg-background px-4">
            {step.active || step.completed ? (
              <Link to={step.link} className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-sans text-sm border-2 ${step.completed ? 'bg-primary-900 border-primary-900 text-white' : 'bg-white border-primary-900 text-primary-900 font-semibold'}`}>
                  {step.completed ? <Check className="w-4 h-4" /> : index + 1}
                </div>
                <span className={`mt-2 text-xs font-display uppercase tracking-widest ${step.active && !step.completed ? 'text-primary-900 font-semibold' : 'text-text-secondary'}`}>
                  {step.name}
                </span>
              </Link>
            ) : (
              <div className="flex flex-col items-center opacity-50 cursor-not-allowed">
                <div className="w-8 h-8 rounded-full flex items-center justify-center font-sans text-sm border-2 bg-secondary/50 border-secondary text-text-secondary">
                  {index + 1}
                </div>
                <span className="mt-2 text-xs font-display uppercase tracking-widest text-text-secondary">
                  {step.name}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CheckoutSteps;
