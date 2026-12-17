import { notFound } from "next/navigation";

/** Unknown paths under /fr or /ar render the localized not-found page. */
export default function CatchAll() {
  notFound();
}
