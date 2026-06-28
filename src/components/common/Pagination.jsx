export default function Pagination({ currentPage, pageCount, onPageChange }) {
    const getPages = () => {
        const delta = 2;
        const pages = [];
        const left = Math.max(1, currentPage - delta);
        const right = Math.min(pageCount, currentPage + delta);

        if (left > 1) {
            pages.push(1);
            if (left > 2) pages.push('...');
        }

        for (let i = left; i <= right; i++) pages.push(i);

        if (right < pageCount) {
            if (right < pageCount - 1) pages.push('...');
            pages.push(pageCount);
        }

        return pages;
    };

    if (pageCount <= 1) return null;

    return (
        <nav className="flex justify-center items-center gap-2 mt-8" aria-label="Pagination">
            <button
                type="button"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage <= 1}
                className="px-3 py-2 rounded border border-gray-line text-gray-txt hover:bg-gray-light disabled:opacity-40 disabled:cursor-not-allowed"
            >
                Trước
            </button>

            {getPages().map((page, index) =>
                page === '...' ? (
                    <span key={`ellipsis-${index}`} className="px-2 text-gray-txt">
                        ...
                    </span>
                ) : (
                    <button
                        key={page}
                        type="button"
                        onClick={() => onPageChange(page)}
                        className={`min-w-10 px-3 py-2 rounded border ${
                            page === currentPage
                                ? 'bg-primary text-white border-primary'
                                : 'border-gray-line text-gray-txt hover:bg-gray-light'
                        }`}
                    >
                        {page}
                    </button>
                )
            )}

            <button
                type="button"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage >= pageCount}
                className="px-3 py-2 rounded border border-gray-line text-gray-txt hover:bg-gray-light disabled:opacity-40 disabled:cursor-not-allowed"
            >
                Sau
            </button>
        </nav>
    );
}