import { ViewTransition, type ReactNode } from "react";
import { ScrollRevealObserver } from "@/components/ui/scroll-reveal-observer";

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <>
      <ViewTransition
        enter={{
          "nav-forward": "nav-forward",
          "nav-back": "nav-back",
          default: "none",
        }}
        exit={{
          "nav-forward": "nav-forward",
          "nav-back": "nav-back",
          default: "none",
        }}
        default="none"
      >
        {children}
      </ViewTransition>
      <ScrollRevealObserver />
    </>
  );
}
