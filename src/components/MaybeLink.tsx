/** Opens an outside page in a new tab, or is a plain box until a link is added. */
export function MaybeLink({ url, className, children }: { url: string; className: string; children: React.ReactNode }) {
  if (!url) return <div className={className}>{children}</div>;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
