import Link from "next/link";
import { nav, REPO_URL } from "@/data/site";
import { vf } from "@/data/voidforge";

export function Footer() {
  return (
    <footer className="credits void">
      <div className="credits-row">
        <p className="credits-end" aria-hidden="true">The end&hellip;?</p>
        {/* Tom's own credits line, from version 23 */}
        <p className="credits-line">
          Built by VoidForge. Written by Bilbo. Designed by Galadriel. Tested by Batman. Deployed by Kusanagi. Created by{" "}
          <a href="https://www.linkedin.com/in/tmcleod3/">Thomas McLeod</a>.
        </p>
        <ul>
          {nav.map((item) => (
            <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
          ))}
          <li><Link href="/upgrade">Upgrade from v23</Link></li>
          <li><a href={REPO_URL}>GitHub</a></li>
        </ul>
        <p className="credits-small">
          The lessons, counts and terminal output on this site are generated from VoidForge {vf.version} at commit{" "}
          <a href={`${REPO_URL}/tree/${vf.commit}`}>{vf.commit.slice(0, 7)}</a>. MIT licensed. The characters belong to
          their creators and owners, who have no part in VoidForge.
        </p>
      </div>
    </footer>
  );
}
