import * as React from "react";

const Dialog = ({ open, onOpenChange, children }) => {
  if (!open) return null;
  return <>{children}</>;
};

const DialogTrigger = ({ asChild, children, onClick }) => {
  if (asChild) return children;
  return <button onClick={onClick}>{children}</button>;
};

const DialogContent = ({ children, ...props }) => (
  <div {...props}>{children}</div>
);

const DialogHeader = ({ children, ...props }) => (
  <div {...props}>{children}</div>
);

const DialogTitle = ({ children, ...props }) => (
  <h2 {...props}>{children}</h2>
);

const DialogDescription = ({ children, ...props }) => (
  <p {...props}>{children}</p>
);

const DialogFooter = ({ children, ...props }) => (
  <div {...props}>{children}</div>
);

export {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
};








