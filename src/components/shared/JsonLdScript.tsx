interface JsonLdScriptProps {
  data: Record<string, unknown>;
}

/**
 * Renders an XSS-safe JSON-LD structured data script tag.
 */
export default function JsonLdScript({ data }: JsonLdScriptProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
