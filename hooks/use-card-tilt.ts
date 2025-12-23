'use client';

import { useEffect, useState, RefObject } from 'react';

export function useCardTilt(ref: RefObject<HTMLDivElement>) {
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg)');

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xRotation = -((y - rect.height / 2) / 15);
      const yRotation = (x - rect.width / 2) / 15;
      setTransform(`rotateX(${xRotation}deg) rotateY(${yRotation}deg)`);
    };

    const handleMouseLeave = () => {
      setTransform('rotateX(0deg) rotateY(0deg)');
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [ref]);

  return transform;
}

