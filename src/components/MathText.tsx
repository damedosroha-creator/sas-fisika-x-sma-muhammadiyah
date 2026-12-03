import React, { useMemo } from 'react';
import katex from 'katex';

interface Props {
  text: string;
  className?: string;
  block?: boolean;
}

function renderLatexSegment(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return expr;
  }
}

export const MathText: React.FC<Props> = ({ text, className = '', block = false }) => {
  const parts = useMemo(() => {
    if (block) {
      return [{ type: 'block-math' as const, content: text }];
    }
    const tokens: Array<{ type: 'text' | 'inline-math' | 'block-math'; content: string }> = [];
    const regex = /(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({ type: 'text', content: text.slice(lastIndex, match.index) });
      }
      const raw = match[0];
      if (raw.startsWith('$$') && raw.endsWith('$$')) {
        tokens.push({ type: 'block-math', content: raw.slice(2, -2) });
      } else if (raw.startsWith('$') && raw.endsWith('$')) {
        tokens.push({ type: 'inline-math', content: raw.slice(1, -1) });
      }
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      tokens.push({ type: 'text', content: text.slice(lastIndex) });
    }
    return tokens;
  }, [text, block]);

  if (block) {
    return (
      <div
        className={`overflow-x-auto py-1 text-slate-900 ${className}`}
        dangerouslySetInnerHTML={{ __html: renderLatexSegment(text, true) }}
      />
    );
  }

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.type === 'text') {
          return <React.Fragment key={idx}>{part.content}</React.Fragment>;
        }
        if (part.type === 'block-math') {
          return (
            <span
              key={idx}
              className="block overflow-x-auto my-2"
              dangerouslySetInnerHTML={{ __html: renderLatexSegment(part.content, true) }}
            />
          );
        }
        return (
          <span
            key={idx}
            className="inline-block align-baseline mx-0.5"
            dangerouslySetInnerHTML={{ __html: renderLatexSegment(part.content, false) }}
          />
        );
      })}
    </span>
  );
};
