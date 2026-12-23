import Image from 'next/image';

import type { Project } from '../model/schema';

const COVER_SIZE = { width: 1280, height: 800 } as const;

interface ProjectCoverProps {
  url: NonNullable<Project['coverUrl']>;
  className?: string | undefined;
}

/** Обложка декоративная: название проекта всегда стоит рядом. */
export function ProjectCover({ url, className }: ProjectCoverProps) {
  return <Image className={className} src={url} alt="" {...COVER_SIZE} />;
}
