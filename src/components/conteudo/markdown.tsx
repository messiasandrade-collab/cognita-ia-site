import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

/** Texto dos posts. O HTML cru é ignorado pelo react-markdown, então o conteúdo não injeta script. */
export function Markdown({ texto }: { texto: string }) {
  return (
    <div className="prosa">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => (
            <a href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              {children}
            </a>
          ),
        }}
      >
        {texto}
      </ReactMarkdown>
    </div>
  )
}
