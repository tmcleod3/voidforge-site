import Link from "next/link";
import { nav, REPO_URL } from "@/data/site";
import { vf } from "@/data/voidforge";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <ul>
          {nav.map((item) => (
            <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
          ))}
          <li><Link href="/upgrade">Upgrade from v23</Link></li>
          <li><a href={REPO_URL}>GitHub</a></li>
        </ul>
        <p>
          The lessons, counts and terminal output on this site are generated from VoidForge {vf.version} at commit{" "}
          <a href={`${REPO_URL}/tree/${vf.commit}`}>{vf.commit.slice(0, 7)}</a>. MIT licensed.
        </p>
      </div>
    </footer>
  );
}
