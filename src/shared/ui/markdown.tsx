import rehypeShiki, { type RehypeShikiOptions } from '@shikijs/rehype';
import { MarkdownAsync } from 'react-markdown';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';

import styles from './markdown.module.css';

const shikiOptions: RehypeShikiOptions = {
  // Блоки без языка тоже получают tabindex и прокручиваются с клавиатуры.
  defaultLanguage: 'text',
  theme: 'github-dark-default',
  fallbackLanguage: 'text',
};

interface MarkdownProps {
  children: string;
}

/** Рендерит Markdown на сборке: подсветка кода не попадает в клиентский бандл. */
export function Markdown({ children }: MarkdownProps) {
  return (
    <div className={styles.markdown}>
      <MarkdownAsync
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug, [rehypeShiki, shikiOptions]]}
      >
        {children}
      </MarkdownAsync>
    </div>
  );
}
