import { useEffect, useState } from "react";
import { codeToHtml } from "shiki";
import draculaCustom from "../../dracula-costum.json";

function CodeBlock({ children, lang = "jsx" }) {
  const [highlightedCode, setHighlightedCode] = useState("");
  const [copied, setCopied] = useState(false);

  const code = String(children).replace(/^\n|\n$/g, "");

  useEffect(() => {
    let cancelled = false;

    async function highlightCode() {
      try {
        const html = await codeToHtml(code, {
          lang,
          theme: draculaCustom,
        });

        if (!cancelled) {
          setHighlightedCode(html);
        }
      } catch (error) {
        console.error("Error highlighting code:", error);
      }
    }

    highlightCode();

    return () => {
      cancelled = true;
    };
  }, [code, lang]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy code:", error);
    }
  }

  return (
    <div
      tabIndex={0}
      className="
       code-block
        relative my-6 overflow-x-auto rounded-xl border border-border
        text-sm leading-relaxed
        cursor-text
        transition-colors duration-200
        focus-within:border-accent
        focus:border-accent
        [&_pre]:m-0 [&_pre]:min-w-max [&_pre]:p-4
      "
    >
      {/* Copy button */}
      <button
        onClick={handleCopy}
        className="
          absolute right-3 top-3 z-10
          rounded-md border border-white/10
          bg-surface-elevated px-3 py-1.5
          text-xs text-[#f8f8f2]
          transition-colors hover:bg-surface
        "
      >
        {copied ? "Copied!" : "Copy"}
      </button>

      {/* Highlighted code */}
      {highlightedCode ? (
        <div dangerouslySetInnerHTML={{ __html: highlightedCode }} />
      ) : (
        <pre className="bg-surface p-4 text-[#f8f8f2]">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}

export default CodeBlock;
