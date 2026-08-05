import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, XCircle } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />,
    info: <Info className="w-5 h-5 text-blue-500 flex-shrink-0" />,
    warning: <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />,
    error: <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
  };

  const borders = {
    success: 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/90 dark:bg-emerald-950/80',
    info: 'border-blue-200 dark:border-blue-800 bg-blue-50/90 dark:bg-blue-950/80',
    warning: 'border-amber-200 dark:border-amber-800 bg-amber-50/90 dark:bg-amber-950/80',
    error: 'border-red-200 dark:border-red-800 bg-red-50/90 dark:bg-red-950/80'
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce-short">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-md shadow-soft-lg text-sm font-medium text-slate-800 dark:text-slate-100 ${borders[toastMessage.type]}`}>
        {icons[toastMessage.type]}
        <span>{toastMessage.msg}</span>
      </div>
    </div>
  );
};
