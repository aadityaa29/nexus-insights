import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function DashboardLayout({
  children,
}: Props) {
  return (
    <div className="relative w-full">
      {/* Decorative Glow */}

      <div
        className="
        absolute
        -top-20
        left-1/2
        -translate-x-1/2
        h-[400px]
        w-[400px]
        rounded-full
        bg-violet-500/10
        blur-[120px]
        pointer-events-none
        "
      />

      <div
        className="
        absolute
        top-[40%]
        right-0
        h-[350px]
        w-[350px]
        rounded-full
        bg-cyan-500/10
        blur-[120px]
        pointer-events-none
        "
      />

      <div
        className="
        relative
        z-10
        max-w-[1600px]
        mx-auto
        space-y-10
        "
      >
        {children}
      </div>
    </div>
  );
}