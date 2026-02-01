'use client';

import { useEffect, useState } from 'react';
import { Check, ChefHat, Bike, Home } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { OrderStatus } from '@/lib/types';

const steps = [
  { id: 'กำลังดำเนินการ', name: 'กำลังเตรียม', icon: ChefHat },
  { id: 'จัดส่งแล้ว', name: 'กำลังจัดส่ง', icon: Bike },
  { id: 'จัดส่งสำเร็จ', name: 'จัดส่งสำเร็จ', icon: Home },
];

const stepStatusMap: Record<OrderStatus, number> = {
    'กำลังดำเนินการ': 0,
    'จัดส่งแล้ว': 1,
    'ยกเลิก': -1,
    'จัดส่งสำเร็จ': 2
}

export function OrderTracker({ status }: { status: OrderStatus }) {
  const [currentStep, setCurrentStep] = useState(stepStatusMap[status]);

  useEffect(() => {
    setCurrentStep(stepStatusMap[status]);
  }, [status]);


  if (status === 'ยกเลิก') {
    return (
        <div className="text-center py-4">
            <h3 className="text-xl font-semibold text-destructive">การสั่งซื้อถูกยกเลิก</h3>
        </div>
    )
  }

  return (
    <div className="w-full">
      <nav aria-label="Progress">
        <ol role="list" className="flex items-center">
          {steps.map((step, stepIdx) => (
            <li
              key={step.name}
              className={cn('relative', { 'flex-1': stepIdx !== steps.length - 1 })}
            >
              <>
                {stepIdx <= currentStep ? (
                  <div className="flex items-center">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      {stepIdx < currentStep ? <Check className="h-6 w-6" /> : <step.icon className="h-6 w-6" aria-hidden="true" />}
                    </span>
                    <span className="ml-4 font-medium text-primary">{step.name}</span>
                  </div>
                ) : (
                  <div className="flex items-center">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-border">
                      <step.icon className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
                    </span>
                    <span className="ml-4 font-medium text-muted-foreground">{step.name}</span>
                  </div>
                )}

                {stepIdx !== steps.length - 1 ? (
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 mt-5 h-0.5 w-full bg-border" aria-hidden="true">
                    <div className={cn("h-full bg-primary", { "w-full transition-all duration-1000 ease-linear": stepIdx < currentStep, "w-0": stepIdx >= currentStep})} />
                  </div>
                ) : null}
              </>
            </li>
          ))}
        </ol>
      </nav>
      <div className="mt-8 text-center text-muted-foreground">
        <p>เวลาจัดส่งโดยประมาณ: <span className="font-medium text-foreground">15-20 นาที</span></p>
      </div>
    </div>
  );
}
