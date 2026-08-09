import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "group/button inline-flex shrink-0 items-center justify-center rounded-3xl",
    "border border-transparent bg-clip-padding",
    "font-medium whitespace-nowrap",
    "transition-all duration-300",
    "outline-none select-none",
    "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
    "active:not-aria-[haspopup]:translate-y-px",
    "disabled:pointer-events-none disabled:opacity-50",
    "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
    "dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    "[&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        /**
         * Primary button
         * Use for the main action across the website.
         */
        default: ["bg-primary text-primary-foreground", "hover:bg-primary/90"],

        /**
         * Secondary button
         */
        secondary: [
          "bg-green-600",
          "shadow-lg",
          "hover:scale-105 hover:bg-green-700 hover:shadow-xl",
          "text-white",
        ],

        /**
         * Standard outlined button
         */
        outline: [
          "border-border bg-background",
          "hover:bg-muted hover:text-foreground",
          "aria-expanded:bg-muted aria-expanded:text-foreground",
          "dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        ],

        /**
         * Hero primary CTA
         */
        hero: [
          "bg-blue-600 text-white",
          "shadow-lg",
          "hover:scale-105 hover:bg-blue-700 hover:shadow-xl",
        ],

        /**
         * Hero secondary CTA
         */
        "hero-outline": [
          "border-2 border-gray-300",
          "bg-white/80 text-gray-700",
          "backdrop-blur-sm",
          "hover:border-blue-600 hover:bg-white hover:text-blue-600",
        ],

        /**
         * Minimal button
         */
        ghost: [
          "hover:bg-muted hover:text-foreground",
          "aria-expanded:bg-muted aria-expanded:text-foreground",
          "dark:hover:bg-muted/50",
        ],

        /**
         * Destructive action
         */
        destructive: [
          "bg-destructive/10 text-destructive",
          "hover:bg-destructive/20",
          "focus-visible:border-destructive/40",
          "focus-visible:ring-destructive/20",
          "dark:bg-destructive/20 dark:hover:bg-destructive/30",
          "dark:focus-visible:ring-destructive/40",
        ],

        /**
         * Text/link style
         */
        link: ["h-auto rounded-none", "text-primary underline-offset-4", "hover:underline"],

        // CTA primary for dark / colorful gradient backgrounds
        "hero-dark": [
          "border border-white/20",
          "bg-white/95 text-blue-600",
          "shadow-lg shadow-black/10",
          "backdrop-blur-md",
          "hover:scale-105",
          "hover:bg-white",
          "hover:shadow-xl hover:shadow-black/15",
        ],

        // CTA secondary for dark / colorful gradient backgrounds
        "outline-dark": [
          "border-2 border-white/60",
          "bg-white/10 text-white",
          "backdrop-blur-sm",
          "hover:border-white",
          "hover:bg-white/20",
          "hover:text-white",
        ],
      },

      size: {
        xs: [
          "h-6 gap-1 rounded-[min(var(--radius-md),10px)]",
          "px-2 text-xs",
          "[&_svg:not([class*='size-'])]:size-3",
        ],

        sm: ["h-8 gap-1.5", "px-3 text-sm", "[&_svg:not([class*='size-'])]:size-3.5"],

        default: ["h-10 gap-2", "px-4 text-sm"],

        lg: ["h-12 gap-2.5", "px-6 text-base", "[&_svg:not([class*='size-'])]:size-5"],

        xl: ["h-14 gap-3", "px-8 text-lg", "[&_svg:not([class*='size-'])]:size-5"],

        icon: "size-10",
        "icon-xs": "size-6",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
    },

    compoundVariants: [
      /**
       * Hero buttons are larger and pill-shaped.
       * Keeps the responsive sizing in the component itself.
       */
      {
        variant: "hero",
        size: "lg",
        className: "px-8",
      },
      {
        variant: "hero-outline",
        size: "lg",
        className: "px-8",
      },
    ],

    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface ButtonProps
  extends Omit<ButtonPrimitive.Props, "asChild">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({ className, variant = "hero", size = "default", asChild, ...props }: ButtonProps) {
  if (asChild) {
    const { children, ...restProps } = props as any;
    return (
      <div
        data-slot="button"
        className={cn(buttonVariants({ variant, size, className }))}
        {...restProps}
      >
        {children}
      </div>
    );
  }

  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
