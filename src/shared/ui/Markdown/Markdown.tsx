import rehypeShiki, { type RehypeShikiOptions } from '@shikijs/rehype';
import { MarkdownAsync } from 'react-markdown';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';

import styles from './Markdown.module.scss';

const shikiOptions: RehypeShikiOptions = {
  // Чтобы код без языка тоже прокручивался с клавиатуры
  defaultLanguage: 'text',
  theme: 'github-dark-default',
  fallbackLanguage: 'text',
};

interface MarkdownProps {
  children: string;
}

/** Рендерится при сборке */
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
