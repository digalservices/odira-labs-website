import Link from "next/link";

/**
 * A button that opens the contact page and
 * pre-selects the solution the visitor was reading about.
 */
export default function DemoLink({
  interest,
  children,
  className = "btn btn--primary",
}: {
  interest?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const query = interest ? `?interest=${encodeURIComponent(interest)}` : "";
  return (
    <Link className={className} href={`/contact${query}#contact-form`}>
      {children}
    </Link>
  );
}
