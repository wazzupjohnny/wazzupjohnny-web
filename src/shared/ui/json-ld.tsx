interface JsonLdProps {
  data: Record<string, unknown>;
}

/** Структурированные данные для поисковиков. `<` экранируется, чтобы текст не закрыл тег. */
export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data });

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replaceAll('<', '\\u003c') }}
    />
  );
}
