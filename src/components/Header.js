'use client'

export default function Header({ onExportExcel, onExportPdf }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/80 border-b border-[#38383a]">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#007aff] rounded-2xl flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <h1 className="text-xl font-semibold">Учет краски</h1>
        </div>
        <div className="flex gap-2">
          <button onClick={onExportPdf} className="btn-secondary flex items-center gap-2 text-sm">
            <span className="hidden sm:inline">PDF</span>
          </button>
          <button onClick={onExportExcel} className="btn-secondary flex items-center gap-2 text-sm">
            <span className="hidden sm:inline">Excel</span>
          </button>
        </div>
      </div>
    </header>
  )
}