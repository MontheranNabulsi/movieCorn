import PageShell, { cardClass } from "@/components/PageShell";

const FAQ = [
  ["Can I watch full films here?", "No. This is a discovery app: it shows information and links to trailers on YouTube."],
  ["Where is my account stored?", "Only in this browser. It does not follow you to another device."],
  ["I forgot my password.", "There is no server to reset it. You can create a new account."],
  ["Where do posters and ratings come from?", "From The Movie Database (TMDB). They are a fixed sample and do not update."],
];

const Support = () => (
  <PageShell title="Support" subtitle="Common questions.">
    {FAQ.map(([q, a]) => (
      <details key={q} className={cardClass}>
        <summary className="cursor-pointer font-semibold">{q}</summary>
        <p className="mt-2 text-gray-300">{a}</p>
      </details>
    ))}
    <a className="inline-block text-purple-300 underline" href="https://github.com/MontheranNabulsi/movieCorn/issues" target="_blank" rel="noopener noreferrer">Report a problem on GitHub</a>
  </PageShell>
);

export default Support;
