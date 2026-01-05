import range from "../utils";

export const Pagination = ({ total, limit, currentPage, selectPage }) => {
  const pageCount = Math.ceil(total / limit);
  const pages = range(1, pageCount + 1);
  return (
    <div>
      <ul className="pagination">
        {pages.map((page) => (
          <li
            data-testid="page-container"
            key={page}
            onClick={() => selectPage(page)}
            className={`page-item ${currentPage === page ? "acitve" : ""}`}
          >
            <span className="page-link">{page}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
