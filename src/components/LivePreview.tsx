import React, { useMemo } from 'react'

interface Props {
    content: string;
}

function fakeMarkdownToHtml(content: string): string {
    const start = Date.now();
    while (Date.now() - start < 300) {}
    return content
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/# (.*)/g, "<h1 style='font-size: 1.5rem; font-weight: bold; margin-bottom: 1rem;'>$1</h1>");
}

function LivePreview({ content }: Props) {
  const html = useMemo(() => fakeMarkdownToHtml(content), [content]);
  
  return (
    <div 
        className="text-black"
        dangerouslySetInnerHTML={{ __html: html || "<p style='color: #666; font-style: italic;'>Start typing to see preview...</p>"}}
    />
  )
}

export default React.memo(LivePreview)
