import "./Pagination.css"

type PaginationProps = {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  if (totalPages <= 1) return null

  const getVisiblePages = () => {
    const pages: (number | string)[] = []
    const showFirst = currentPage > 2
    const showLast = currentPage < totalPages - 1

    if (showFirst) {
      pages.push(1)
      if (currentPage > 3) pages.push("...")
    }

    for (
      let i = Math.max(2, currentPage - 1);
      i <= Math.min(totalPages - 1, currentPage + 1);
      i++
    ) {
      pages.push(i)
    }

    if (showLast) {
      if (currentPage < totalPages - 2) pages.push("...")
      pages.push(totalPages)
    }

    return pages
  }

  const visiblePages = getVisiblePages()

  return (
    <div className="pagination">
      <button
        className="pagination-btn"
        disabled={currentPage === 1}
        onClick={() => {
          onPageChange(currentPage - 1)
        }}
      >
        ← Назад
      </button>

      <div className="pagination-pages">
        {visiblePages.map((page, index) => {
          if (page === "...") {
            return (
              <span
                key={`ellipsis-${String(index)}`}
                className="pagination-ellipsis"
              >
                ...
              </span>
            )
          }
          return (
            <button
              key={page}
              className={`pagination-page ${currentPage === page ? "active" : ""}`}
              onClick={() => {
                onPageChange(page)
              }}
            >
              {String(page)}
            </button>
          )
        })}
      </div>

      <button
        className="pagination-btn"
        disabled={currentPage === totalPages}
        onClick={() => {
          onPageChange(currentPage + 1)
        }}
      >
        Вперёд →
      </button>
    </div>
  )
}
