import * as React from 'react';
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default'|'secondary' };
export function Button({ className='', variant='default', ...props }: Props) {
  const base = 'px-4 py-2 rounded-xl text-sm font-medium transition border';
  const sty = variant==='secondary'
    ? 'bg-white border-gray-300 hover:bg-gray-50'
    : 'bg-red-600 text-white border-red-600 hover:bg-red-700';
  return <button className={`${base} ${sty} ${className}`} {...props} />;
}
