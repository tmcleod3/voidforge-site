import type { Metadata } from "next";
import Link from "next/link";
import { Poster } from "@/components/comic";
import { portrait } from "@/data/crew";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <Poster title="title-lost" alt="Lost in space!" ink="violet" art="chani" artAlt={portrait("Chani").alt} says="The desert remembers everything.">
      <p>This page doesn&rsquo;t exist. VoidForge was rebuilt for version 24, and most of the old pages went with it.</p>
      <ul className="bullets">
        <li><Link href="/lessons">Search the lessons</Link> if you came here with a problem to fix.</li>
        <li><Link href="/upgrade">Read the upgrade page</Link> if you use version 23.</li>
        <li><Link href="/">Start at the home page</Link> if you are new here.</li>
      </ul>
    </Poster>
  );
}
