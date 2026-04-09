type ToolbarProps = {
  selectedImageName?: string;
  disabled?: boolean;
  loading?: boolean;
  onRunAnalysis: () => void;
};

export function Toolbar({
  selectedImageName,
  disabled = false,
  loading = false,
  onRunAnalysis,
}: ToolbarProps) {
  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 shadow-lg">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-400">Active Asset</p>
          <p className="text-sm font-medium text-slate-200">
            {selectedImageName ?? "Select an image from the gallery"}
          </p>
        </div>
        <button
          type="button"
          onClick={onRunAnalysis}
          disabled={disabled || loading}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Running AI Analysis..." : "Run AI Analysis"}
        </button>
      </div>
    </section>
  );
}
