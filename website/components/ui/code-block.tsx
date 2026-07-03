"use client";

import { useEffect, useState } from "react";
import { codeToHtml } from "shiki";

interface CodeBlockProps {
  code: string;
  lang?: string;
  className?: string;
}

export function CodeBlock({ code, lang = "bash", className }: CodeBlockProps) {
  const [html, setHtml] = useState<string>("");

  useEffect(() => {
    let mounted = true;
    
    async function highlight() {
      try {
        const result = await codeToHtml(code, {
          lang,
          theme: "dark-plus",
        });
        if (mounted) {
          setHtml(result);
        }
      } catch (err) {
        console.error("Shiki highlight error:", err);
      }
    }

    highlight();

    return () => {
      mounted = false;
    };
  }, [code, lang]);

  if (!html) {
    return (
      <div className={className}>
        <pre className="shiki dark-plus" style={{ backgroundColor: "#1E1E1E", color: "#D4D4D4" }}>
          <code>{code}</code>
        </pre>
      </div>
    );
  }

  return (
    <div 
      className={className} 
      dangerouslySetInnerHTML={{ __html: html }} 
    />
  );
}
