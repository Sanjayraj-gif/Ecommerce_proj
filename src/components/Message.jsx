import React from 'react';

const Message = ({ variant = 'info', children }) => {
  const styles = {
    info: 'bg-blue-50 text-blue-700 border-blue-200',
    danger: 'bg-red-50 text-red-700 border-red-200',
    success: 'bg-green-50 text-green-700 border-green-200',
  };

  return (
    <div className={`p-4 rounded-xl border ${styles[variant]} font-medium text-sm my-4`}>
      {children}
    </div>
  );
};

export default Message;
