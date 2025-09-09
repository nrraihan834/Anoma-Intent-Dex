import * as React from 'react';
export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const cls = 'w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500';
  return <input className={cls} {...props} />;
}
