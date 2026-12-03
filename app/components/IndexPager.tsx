import Link from "next/link";

export default function IndexPager({
  page,
  totalPages,
  hrefFor,
}: {
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
}) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav className="index-pager" aria-label="Pagination">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} rel="prev">
          Previous
        </Link>
      ) : (
        <span className="index-pager-disabled">Previous</span>
      )}
      <ol>
        {pages.map((number) => (
          <li key={number}>
            {number === page ? (
              <span aria-current="page">{number}</span>
            ) : (
              <Link href={hrefFor(number)}>{number}</Link>
            )}
          </li>
        ))}
      </ol>
      {page < totalPages ? (
        <Link href={hrefFor(page + 1)} rel="next">
          Next
        </Link>
      ) : (
        <span className="index-pager-disabled">Next</span>
      )}
    </nav>
  );
}
