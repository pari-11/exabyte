// Structured data that search engines read; it shows nothing on the page.
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so no text in the data can close the script tag
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
