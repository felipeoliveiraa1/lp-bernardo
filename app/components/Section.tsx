interface SectionProps {
  children: React.ReactNode;
  variant?: "dark" | "light";
  className?: string;
  id?: string;
}

export function Section({
  children,
  variant = "dark",
  className = "",
  id,
}: SectionProps) {
  const bg = variant === "dark" ? "bg-[#181009]" : "bg-[#E5E5E5]";
  const text = variant === "dark" ? "text-white" : "text-[#333333]";

  return (
    <section
      id={id}
      className={`${bg} ${text} py-16 md:py-20 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
