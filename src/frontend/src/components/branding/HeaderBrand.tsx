interface HeaderBrandProps {
  className?: string;
}

export function HeaderBrand({ className = '' }: HeaderBrandProps) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <img
        src="/assets/generated/axis-max-life-logo-placeholder.dim_512x512.png"
        alt="Axis Max Life Insurance"
        className="h-16 w-auto md:h-20 object-contain"
      />
    </div>
  );
}
