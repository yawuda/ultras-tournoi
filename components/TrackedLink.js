'use client';
import { track } from '@vercel/analytics';

// Lien externe dont chaque clic est compté dans Vercel Web Analytics (onglet Events).
export default function TrackedLink({ event, source, children, ...props }) {
  return (
    <a {...props} onClick={() => { try { track(event, { source }); } catch {} }}>
      {children}
    </a>
  );
}
