const variants = {
  primary: "bg-primary text-white hover:bg-primary-dark",
  secondary:
    "border-2 border-primary bg-white text-primary hover:bg-primary-soft",
  light: "bg-white text-primary hover:bg-accent-soft",
  ghostLight: "border-2 border-white/70 text-white hover:bg-white/10",
  whatsapp: "bg-[#25D366] text-ink hover:bg-[#1fbe5b]",
};

export type ButtonVariant = keyof typeof variants;

export const buttonClass = (
  variant: ButtonVariant = "primary",
  className = "",
) =>
  `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-2 text-base font-semibold transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[0.97] ${variants[variant]} ${className}`;
