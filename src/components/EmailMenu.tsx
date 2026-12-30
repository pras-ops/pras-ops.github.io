import React, { useEffect, useId, useRef, useState } from 'react';
import { Mail, ExternalLink, Copy, Check } from 'lucide-react';

const EMAIL = 'jacobprashant20@gmail.com';
const GMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;

const itemClass =
  'flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium text-gray-900 hover:bg-amber-100 focus-visible:bg-amber-100 cursor-pointer';

interface EmailMenuProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  hoverBackground?: string;
  label?: string;
  /** Where the menu opens relative to the button. */
  side?: 'top' | 'bottom';
  align?: 'start' | 'center';
}

// A plain mailto link does nothing on computers with no email app set up, so offer Gmail and copy too.
const EmailMenu: React.FC<EmailMenuProps> = ({
  children, className, style, hoverBackground, label, side = 'bottom', align = 'start',
}) => {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      // Clipboard access can be blocked; let the visitor copy it by hand.
      window.prompt('Copy this email address:', EMAIL);
    }
  };

  return (
    <div
      ref={rootRef}
      className="relative inline-block"
      onBlur={e => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-label={label}
        title={label}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => { setCopied(false); setOpen(o => !o); }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`cursor-pointer ${className ?? ''}`}
        style={hovered && hoverBackground ? { ...style, background: hoverBackground } : style}
      >
        {children}
      </button>
      {open && (
        <div
          id={menuId}
          className={`absolute z-50 w-56 rounded-xl border border-gray-300 bg-white p-1.5 ${side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'} ${align === 'center' ? 'left-0 sm:left-1/2 sm:-translate-x-1/2' : 'left-0'}`}
        >
          <a href={`mailto:${EMAIL}`} className={itemClass} onClick={() => setOpen(false)}>
            <Mail size={16} /> Open email app
          </a>
          <a href={GMAIL_URL} target="_blank" rel="noreferrer" className={itemClass} onClick={() => setOpen(false)}>
            <ExternalLink size={16} /> Open in Gmail
          </a>
          <button type="button" className={itemClass} onClick={copy}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span aria-live="polite">{copied ? 'Address copied' : 'Copy email address'}</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default EmailMenu;
