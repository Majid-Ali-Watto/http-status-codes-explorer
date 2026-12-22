import { StatusCodeDetails } from '@/types';

export default function DownloadButton({ filteredCode }: { filteredCode: StatusCodeDetails[] }) {
    // Loaded on demand: jsPDF is heavy and only needed when the user downloads.
    const handleDownload = async () => {
        const { downloadPDFTable } = await import("@/utils/downloadPdf");
        downloadPDFTable(filteredCode);
    };

    return (
        <button
            type="button"
            onClick={handleDownload}
            disabled={filteredCode.length === 0}
            className="flex h-11 shrink-0 items-center gap-2 rounded-lg bg-blue-700 px-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Download the list as PDF"
            title="Download the list as PDF"
        >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v12m0 0-5-5m5 5 5-5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
            </svg>
            PDF
        </button>
    );
}
