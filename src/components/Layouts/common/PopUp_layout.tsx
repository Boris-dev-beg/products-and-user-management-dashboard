export default function PopUp_layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="w-screen h-screen fixed flex items-center justify-center bg-heading/50 inset-0 z-50">
      <div className="w-3/4 h-[95vh] rounded-card bg-card-bg flex flex-col p-6">
        {children}
      </div>
    </section>
  );
}
