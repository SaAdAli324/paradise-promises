/** Shared domain-agnostic types used by components/ui primitives. */
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BreadcrumbLinkItem {
  label: string;
  href?: string;
}
