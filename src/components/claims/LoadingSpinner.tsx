export function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
        <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin shadow-[0_0_15px_rgba(29,100,201,0.3)]" />
      </div>
      <p className="mt-6 text-primary font-bold text-sm tracking-widest uppercase animate-pulse">
        Cargando portal...
      </p>
    </div>
  );
}