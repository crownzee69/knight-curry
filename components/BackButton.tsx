'use client';

import { useRouter } from 'next/navigation';
import { IoArrowBack } from 'react-icons/io5';

interface BackButtonProps {
  fallbackHref: string;
  fallbackText: string;
}

export default function BackButton({ fallbackHref, fallbackText }: BackButtonProps) {
  const router = useRouter();

  const handleBack = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className="inline-flex items-center gap-2 py-2 pr-3 text-primary-dark hover:text-primary font-semibold text-sm sm:text-base mb-6 sm:mb-8 transition-all duration-300 hover:gap-3 group"
    >
      <IoArrowBack aria-hidden="true" className="text-lg group-hover:-translate-x-1 transition-transform" />
      <span>{fallbackText}</span>
    </button>
  );
}

