export const Loading = ({ label = "Loading..." }) => (
  <div className="grid min-h-48 place-items-center rounded-[2rem] bg-white p-10 text-slate-500 shadow-sm">
    <div className="flex items-center gap-3">
      <span className="h-4 w-4 animate-ping rounded-full bg-ocean" />
      <span className="font-semibold">{label}</span>
    </div>
  </div>
);
