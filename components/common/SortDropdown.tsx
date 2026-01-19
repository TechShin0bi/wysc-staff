import Link from "next/link";

const SortDropdown = () => (
  <div className="dropdown mb-3">
    <Link
      href="#"
      className="btn btn-outline-light bg-white dropdown-toggle"
      data-bs-toggle="dropdown"
    >
      <i className="ti ti-sort-ascending-2 me-2" />
      Sort by A-Z
    </Link>
    <ul className="dropdown-menu p-3">
      <li>
        <Link href="#" className="dropdown-item rounded-1 active">
          Ascending
        </Link>
      </li>
      <li>
        <Link href="#" className="dropdown-item rounded-1">
          Descending
        </Link>
      </li>
      <li>
        <Link href="#" className="dropdown-item rounded-1">
          Recently Viewed
        </Link>
      </li>
      <li>
        <Link href="#" className="dropdown-item rounded-1">
          Recently Added
        </Link>
      </li>
    </ul>
  </div>
);

export default SortDropdown;
