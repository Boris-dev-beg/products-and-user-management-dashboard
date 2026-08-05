export function Button({
  type,
  children,
  btnType,
}: {
  btnType: "primary" | "secondary";
  type?: "button" | "submit" | "reset";
  children: React.ReactNode;
}) {
  return (
    <button
      type={type ?? "button"}
      className={`${btnType === "primary" ? "btn-primary" : "btn-secondary"} flex-nowrap active:scale-95`}
    >
      {children}
    </button>
  );
}

export function SmallButton({
  children,
  isActive,
  onClick
}: {
  children: React.ReactNode;
  isActive?: boolean;
  onClick?: () => void
}) {
  return (
    <button onClick={onClick} className={`${isActive ? "btn-primary" : "btn-outline"} text-sm w-fit active:scale-95 shadow-none`}>
      {children}
    </button>
  );
}
