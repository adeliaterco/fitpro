import React from 'react';
import { Printer } from 'lucide-react';
import { Button } from './button';

interface PrintButtonProps {
  className?: string;
}

export const PrintButton: React.FC<PrintButtonProps> = ({ className }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <Button 
      onClick={handlePrint} 
      variant="outline" 
      className={`no-print gap-2 ${className}`}
    >
      <Printer className="w-4 h-4" />
      Imprimir
    </Button>
  );
};
