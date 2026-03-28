import React, { ReactNode } from "react";

function BuilderLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full min-h-0 w-full flex-1 overflow-hidden">
      {children}
    </div>
  );
}

export default BuilderLayout;
