import { RiOpenaiLine, RiGrokAiLine } from "react-icons/ri";
import { SiClaude, SiGoogle, SiPerplexity } from "react-icons/si";
import { IoArrowUpOutline } from "react-icons/io5";

const assistants = [
  { name: "ChatGPT", icon: RiOpenaiLine, url: "https://chatgpt.com/?q=" },
  { name: "Perplexity", icon: SiPerplexity, url: "https://www.perplexity.ai/search?q=" },
  { name: "Claude", icon: SiClaude, url: "https://claude.ai/new?q=" },
  { name: "Google AI Mode", icon: SiGoogle, url: "https://www.google.com/search?udm=50&q=" },
  { name: "Grok", icon: RiGrokAiLine, url: "https://grok.com/?q=" },
];

export default function ArticleAiSummary({ title, url }: { title: string; url: string }) {
  const prompt = `Read and summarize this Vaidehi Craft Journal article: "${title}".\n\n${url}`;


  return <section aria-labelledby="ai-summary-heading" className="border-b border-[#daceb6] bg-[#eee8db]/50 px-[5%] py-6 md:px-[9%] md:py-7">
    <div className="mx-auto flex max-w-[1320px] flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
      <div className="shrink-0">
        <h2 id="ai-summary-heading" style={{ fontSize: "18px", margin: "0 0 6px", letterSpacing: "-0.02em" }}>A fresh perspective, in a few words</h2>
        <p style={{ fontSize: "13px", margin: 0 }}>Summarize this story with your preferred AI assistant.</p>
      </div>
      <div className="flex flex-wrap gap-2" aria-label="Choose an AI assistant">
        {assistants.map(({ name, icon: Icon, url: baseUrl }) => <a key={name} href={`${baseUrl}${encodeURIComponent(prompt)}`} target="_blank" rel="noopener noreferrer nofollow" aria-label={`Summarize this article with ${name} (opens in a new tab)`} className="group inline-flex min-h-11 items-center gap-2 border border-[#244536]/25 bg-[#f5f1e7] px-3 py-2 text-[13px] font-semibold text-[#244536] transition-colors hover:border-[#244536] hover:bg-[#244536] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244536]">
          <Icon aria-hidden="true" size={18} /><span>{name}</span><IoArrowUpOutline aria-hidden="true" size={13} className="rotate-45 opacity-60" />
        </a>)}
      </div>
    </div>

  </section>;
}
