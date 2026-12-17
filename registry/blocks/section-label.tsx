import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/cn";

/**
 * The section eyebrow: a small uppercase label over a region of a page or a group of fields,
 * such as "Needs attention" over a row of cards. It labels without competing with the card
 * titles below it.
 *
 * Never the only heading of a card that has a title slot, and never a link or a button. A column
 * header is not an eyebrow either: tables use TableHead. Pass asChild to make it the heading it
 * is (`<SectionLabel asChild><h2>Pipeline</h2></SectionLabel>`). The style is the lm-eyebrow
 * utility in tokens/base.css, so markup that is not this component can carry it too.
 */
export function SectionLabel({
  className,
  asChild = false,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "div";
  return <Comp className={cn("lm-eyebrow", className)} {...props} />;
}
