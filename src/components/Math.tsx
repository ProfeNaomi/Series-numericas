import React, { useMemo } from 'react';
import katex from 'katex';

interface MathProps {
  math: string;
  block?: boolean;
  className?: string;
}

export function MathExpression({ math, block = false, className = '' }: MathProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: block,
        throwOnError: false,
        strict: false,
      });
    } catch (error) {
      console.error("KaTeX error:", error);
      return error instanceof Error ? error.message : "Error rendering math";
    }
  }, [math, block]);

  return (
    <span
      className={`font-serif ${block ? 'block my-4 text-center overflow-x-auto overflow-y-hidden' : 'inline'} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
