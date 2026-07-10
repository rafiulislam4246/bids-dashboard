"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface MeteorsProps {
  number?: number;
  className?: string;
}

interface Meteor {
  id: number;
  size: number;
  duration: number;
  delay: number;
  left: number;
  animationDuration: number;
}

export function Meteors({ number = 20, className }: MeteorsProps) {
  const [meteors, setMeteors] = useState<Meteor[]>([]);

  useEffect(() => {
    const newMeteors: Meteor[] = [];
    for (let i = 0; i < number; i++) {
      newMeteors.push({
        id: i,
        size: Math.random() * 2 + 1,
        duration: Math.random() * 1.5 + 0.5,
        delay: Math.random() * 10,
        left: Math.random() * 100,
        animationDuration: Math.random() * 1 + 0.5,
      });
    }
    setMeteors(newMeteors);
  }, [number]);

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {meteors.map((meteor) => (
        <span
          key={meteor.id}
          className="absolute top-0 animate-meteor"
          style={{
            left: `${meteor.left}%`,
            animationDelay: `${meteor.delay}s`,
            animationDuration: `${meteor.animationDuration}s`,
          }}
        >
          {/* Meteor head */}
          <span
            className="absolute rounded-full"
            style={{
              width: `${meteor.size}px`,
              height: `${meteor.size}px`,
              background: "linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4)",
              boxShadow: `
                0 0 ${meteor.size * 2}px ${meteor.size}px rgba(99, 102, 241, 0.4),
                0 0 ${meteor.size * 4}px ${meteor.size * 2}px rgba(139, 92, 246, 0.2),
                0 0 ${meteor.size * 6}px ${meteor.size * 3}px rgba(6, 182, 212, 0.1)
              `,
            }}
          />
          {/* Meteor tail */}
          <span
            className="absolute top-1/2 -translate-y-1/2"
            style={{
              left: `${meteor.size}px`,
              width: `${meteor.size * 40}px`,
              height: `${meteor.size * 0.5}px`,
              background: `linear-gradient(90deg, rgba(99, 102, 241, 0.6), rgba(139, 92, 246, 0.3), transparent)`,
              transform: "rotate(-45deg)",
              transformOrigin: "left center",
            }}
          />
        </span>
      ))}
      <style jsx>{`
        @keyframes meteor {
          0% {
            transform: translate(0, 0) rotate(-45deg);
            opacity: 1;
          }
          70% {
            opacity: 1;
          }
          100% {
            transform: translate(calc(100vw + 200px), calc(100vh + 200px)) rotate(-45deg);
            opacity: 0;
          }
        }
        .animate-meteor {
          animation: meteor linear infinite;
        }
      `}</style>
    </div>
  );
}
