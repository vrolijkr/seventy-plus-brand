import React from 'react';

export const SEVENTY_PLUS_LOGO_URL =
  'https://raw.githubusercontent.com/vrolijkr/seventy-plus-brand/main/assets/seventy-plus-technology-logo.svg';

export const SEVENTY_PLUS_COPYRIGHT_LINES = [
  '© 2026 Seventy Plus Technology Group. All rights reserved.',
  'Developed by Rudolf Vrolijk, Mcs, Replit Certified Software Engineer.',
  'Designed By Rudolf H. Vrolijk & Replit',
] as const;

export function SeventyPlusFooter({ logoSrc = SEVENTY_PLUS_LOGO_URL }: { logoSrc?: string }) {
  return (
    <div className="mt-5 border-t border-border pt-5 flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
      <img
        src={logoSrc}
        alt="Seventy Plus Technology Group"
        width={1700}
        height={500}
        className="h-auto w-60 max-w-full shrink-0"
        data-testid="footer-seventy-plus-logo"
      />
      <div className="max-w-2xl text-xs leading-relaxed tracking-normal font-sans text-foreground md:text-right space-y-0.5" data-testid="footer-copyright">
        {SEVENTY_PLUS_COPYRIGHT_LINES.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}
