import Link from "next/link";
import { nav, REPO_URL } from "@/data/site";

export function Header() {
  return (
    <header className="topstrip">
      <div className="topstrip-row">
        <Link href="/" className="topstrip-name">VoidForge</Link>
        <nav aria-label="Main">
          <ul>
            {nav.map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
            <li><a href={REPO_URL}>GitHub</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
