export function BandeauFictif({ className = "" }: { className?: string }) {
  return (
    <p
      className={`rounded-xl border border-or/60 bg-or/15 px-4 py-3 text-[13px] text-brun ${className}`}
    >
      <strong>Contenu d&apos;exemple.</strong> Ce lieu n&apos;est pas encore partenaire : capacités,
      prix, espaces et menus sont fictifs et seront remplacés par les informations validées avec
      l&apos;établissement et les photos Akesso.
    </p>
  );
}
