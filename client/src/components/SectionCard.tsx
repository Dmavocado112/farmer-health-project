/*
 * Terra Viva — Section Card
 * A content card with a colored left-border stripe
 */
import type { ReactNode } from "react";

interface SectionCardProps {
  children: ReactNode;
  borderColor?: string;
  className?: string;
}

export default function SectionCard({
  children,
  borderColor = "border-l-sage",
  className = "",
}: SectionCardProps) {
  return (
    <div
      className={`
        bg-card rounded-lg border-l-4 ${borderColor}
        shadow-sm hover:shadow-md
        transition-shadow duration-200
        p-5 sm:p-7
        ${className}
      `}
    >
      {children}
    </div>
  );
}
