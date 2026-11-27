export default function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10" role="status">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#EDE0C8] border-t-[#E8A64A]" />
      <span className="text-xs font-medium text-[#806F63]">{label}</span>
    </div>
  );
}
