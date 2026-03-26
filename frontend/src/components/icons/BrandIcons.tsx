import React from 'react';

export const GithubIcon = ({ size = 24, className = "", strokeWidth = 2 }: { size?: number, className?: string, strokeWidth?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.18-.35 6.5-1.5 6.5-7a5.3 5.3 0 0 0-1.5-3.8c.15-.38.65-1.8-.15-3.8A5.3 5.3 0 0 0 16.5 3c-1.5 0-3 1-3 1a10.9 10.9 0 0 0-6 0s-1.5-1-3-1a5.3 5.3 0 0 0-1.5 3.8c-.8 2-.3 3.4-.15 3.8A5.3 5.3 0 0 0 3 8.35c0 5.5 3.3 6.6 6.5 7A4.8 4.8 0 0 0 8.5 18v4" />
    <path d="M9 18c-4.5 1.5-5-2-7-2" />
  </svg>
);

export const LinkedinIcon = ({ size = 24, className = "", strokeWidth = 2 }: { size?: number, className?: string, strokeWidth?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
