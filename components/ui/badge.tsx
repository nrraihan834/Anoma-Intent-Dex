import * as React from 'react';
export function Badge({ children, variant='default', className='', ...props }: any) {
  const base='inline-flex items-center px-2 py-1 rounded-lg text-xs border';
  const sty = variant==='secondary' ? 'bg-gray-100 border-gray-300' : 'bg-red-600 text-white border-red-600';
  return <span className={`${base} ${sty} ${className}`} {...props}>{children}</span>;
}
