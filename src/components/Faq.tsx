/**
 * FAQ dépliable (finitions UX, 12 déc. 2026) : balises details/summary, sans JavaScript.
 * Les réponses restent dans la page (Google les lit, le JSON-LD FAQPage aussi).
 * Pas de traits blancs entre les questions (DA ardoise) : de simples blocs à fond plus foncé.
 */
export function Faq({
  questions,
  sombre = false,
}: {
  questions: { q: string; r: string }[];
  /** Sur une section foncée : texte blanc. */
  sombre?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3">
      {questions.map((f, i) => (
        <details
          key={f.q}
          open={i === 0}
          className="group rounded-2xl bg-black/25 shadow-[0_10px_24px_-14px_rgba(0,0,0,0.9)] transition-colors open:bg-black/35"
        >
          <summary
            className={`faq-question flex items-center justify-between gap-4 rounded-2xl px-5 py-4 font-semibold hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-or ${
              sombre ? "text-[16px] text-white" : "text-[17px] text-brun sm:text-[18px]"
            }`}
          >
            {f.q}
            <span aria-hidden className="faq-signe shrink-0 text-[24px] leading-none font-normal">
              +
            </span>
          </summary>
          <p className={`faq-reponse px-5 pb-5 ${sombre ? "text-[15px] text-creme-texte" : "text-[16px] text-texte-doux"}`}>{f.r}</p>
        </details>
      ))}
    </div>
  );
}
