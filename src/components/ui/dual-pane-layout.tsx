import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DualPaneLayoutProps {
  leftPane: ReactNode;
  rightPane: ReactNode;
  leftPaneClassName?: string;
  rightPaneClassName?: string;
  containerClassName?: string;
  reverseOnMobile?: boolean;
  equalHeight?: boolean;
}

export const DualPaneLayout = ({
  leftPane,
  rightPane,
  leftPaneClassName,
  rightPaneClassName,
  containerClassName,
  reverseOnMobile = false,
  equalHeight = true,
}: DualPaneLayoutProps) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-8",
        containerClassName
      )}
    >
      {/* Left Pane */}
      <div
        className={cn(
          "flex flex-col",
          reverseOnMobile && "md:order-1 order-2",
          !reverseOnMobile && "order-1 md:order-1",
          equalHeight && "h-full",
          leftPaneClassName
        )}
      >
        {leftPane}
      </div>

      {/* Right Pane */}
      <div
        className={cn(
          "flex flex-col",
          reverseOnMobile && "md:order-2 order-1",
          !reverseOnMobile && "order-2 md:order-2",
          equalHeight && "h-full",
          rightPaneClassName
        )}
      >
        {rightPane}
      </div>
    </div>
  );
};

