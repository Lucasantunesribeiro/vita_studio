"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "single" | "multiple";
}

export function Accordion({ className, children, type = "single", ...props }: AccordionProps) {
  const [activeIndexes, setActiveIndexes] = useState<number[]>([]);

  const toggleIndex = (index: number) => {
    if (type === "single") {
      setActiveIndexes(activeIndexes.includes(index) ? [] : [index]);
    } else {
      setActiveIndexes(
        activeIndexes.includes(index)
          ? activeIndexes.filter((i) => i !== index)
          : [...activeIndexes, index]
      );
    }
  };

  return (
    <div className={cn("space-y-2", className)} {...props}>
      {React.Children.map(children, (child, index) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as React.ReactElement<AccordionItemProps>, {
            isOpen: activeIndexes.includes(index),
            onToggle: () => toggleIndex(index),
            index,
          });
        }
        return child;
      })}
    </div>
  );
}

interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  index?: number;
  isOpen?: boolean;
  onToggle?: () => void;
}

export function AccordionItem({ className, children, isOpen, onToggle, ...props }: AccordionItemProps) {
  return (
    <div
      className={cn("border rounded-lg", className)}
      data-state={isOpen ? "open" : "closed"}
      {...props}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as React.ReactElement<{ isOpen?: boolean; onToggle?: () => void }>, {
            isOpen,
            onToggle,
          });
        }
        return child;
      })}
    </div>
  );
}

interface AccordionTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isOpen?: boolean;
  onToggle?: () => void;
}

export function AccordionTrigger({ className, children, isOpen, onToggle, ...props }: AccordionTriggerProps) {
  return (
    <button
      className={cn(
        "flex flex-1 w-full items-center justify-between py-4 px-6 font-medium transition-all hover:bg-accent/50 text-left [&[data-state=open]>svg]:rotate-180",
        className
      )}
      data-state={isOpen ? "open" : "closed"}
      onClick={onToggle}
      {...props}
    >
      {children}
      <svg
        className="h-4 w-4 shrink-0 transition-transform duration-200"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );
}

interface AccordionContentProps extends React.HTMLAttributes<HTMLDivElement> {
  isOpen?: boolean;
}

export function AccordionContent({ className, children, isOpen, ...props }: AccordionContentProps) {
  return (
    <div
      className={cn(
        "overflow-hidden transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
        !isOpen && "hidden"
      )}
      data-state={isOpen ? "open" : "closed"}
      {...props}
    >
      <div className={cn("pb-4 pt-0 px-6", className)}>{children}</div>
    </div>
  );
}
