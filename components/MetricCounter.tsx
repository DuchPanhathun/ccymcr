"use client";

import { useState } from "react";

interface MetricCounterProps {
  value: string;
  label: string;
  suffix?: string;
  icon?: React.ReactNode;
}

export default function MetricCounter({ value, label, suffix = "", icon }: MetricCounterProps) {
  return (
    <div className="flex flex-col items-center text-center p-6">
      {icon && <div className="mb-4 text-primary">{icon}</div>}
      <div className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2">
        {value}
        {suffix && <span className="text-primary">{suffix}</span>}
      </div>
      <div className="text-gray-600 font-medium">{label}</div>
    </div>
  );
}
