import { useState, useCallback } from 'react';
import { Copy, Check } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  className?: string;
  label?: string;
  successLabel?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  onCopy?: () => void;
}

export default function CopyButton({
  text,
  className = '',
  label = 'Copy',
  successLabel = 'Copied!',
  variant = 'secondary',
  size = 'md',
  onCopy,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      // Modern clipboard API
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      setCopied(true);
      onCopy?.();
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }, [text, onCopy]);

  const variantStyles = {
    primary: copied
      ? 'bg-green-600 text-white shadow-green-200'
      : 'bg-primary-600 hover:bg-primary-700 text-white shadow-primary-200',
    secondary: copied
      ? 'bg-green-100 text-green-700 border-green-200'
      : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-200',
    ghost: copied
      ? 'text-green-600'
      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100',
  };

  const sizeStyles = {
    sm: 'px-2.5 py-1.5 text-xs gap-1.5',
    md: 'px-3 py-2 text-sm gap-2',
    lg: 'px-4 py-2.5 text-sm gap-2',
  };

  return (
    <button
      onClick={handleCopy}
      disabled={!text}
      className={`
        inline-flex items-center justify-center font-medium rounded-lg
        transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${variant !== 'ghost' ? 'shadow-sm border' : ''}
        ${className}
      `}
    >
      {copied ? (
        <>
          <Check className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
          <span>{successLabel}</span>
        </>
      ) : (
        <>
          <Copy className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
