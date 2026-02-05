import { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  centered?: boolean;
}

export const SectionHeading = ({
  title,
  subtitle,
  children,
  centered = false,
}: SectionHeadingProps) => {
  return (
    <div className={`mb-10 md:mb-12 ${centered ? "text-center" : ""}`}>
      <div className={`line-accent mb-4 ${centered ? "mx-auto" : ""}`} />
      <h2 className="text-3xl md:text-4xl font-bold text-steel-dark mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-muted-foreground max-w-2xl">
          {subtitle}
        </p>
      )}
      {children}
    </div>
  );
};
