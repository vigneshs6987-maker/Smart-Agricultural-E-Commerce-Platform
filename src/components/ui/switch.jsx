import * as React from "react";

const Switch = ({ checked, onCheckedChange, disabled, ...props }) => {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onCheckedChange?.(e.target.checked)}
      disabled={disabled}
      {...props}
      style={{
        width: "40px",
        height: "24px",
        cursor: disabled ? "not-allowed" : "pointer",
      }}
    />
  );
};

Switch.displayName = "Switch";

export { Switch };








