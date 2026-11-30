type RichTextProps = {
  /** Must be sanitized HTML from src/content, never user input. */
  html: string;
};

export function RichText({ html }: RichTextProps) {
  return (
    <div
      className="mx-auto max-w-3xl space-y-4 [&_a]:text-terracotta [&_a]:underline [&_h2]:mt-8 [&_h2]:text-3xl [&_h3]:mt-6 [&_h3]:text-2xl [&_h4]:font-semibold [&_h4]:text-ink [&_li]:mb-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_strong]:text-ink [&_ul]:list-disc [&_ul]:pl-6"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
