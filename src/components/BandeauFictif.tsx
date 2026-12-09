export function BandeauFictif({
  photosReelles = false,
  partenaire = false,
  className = "",
}: {
  photosReelles?: boolean;
  partenaire?: boolean;
  className?: string;
}) {
  return (
    <p className={`rounded-xl border border-or/60 bg-or/15 px-4 py-3 text-[13px] text-brun ${className}`}>
      {partenaire ? (
        <>
          <strong>Infos en cours de validation.</strong> Capacités, espaces et menus sont indicatifs et
          seront confirmés avec l&apos;établissement.
        </>
      ) : (
        <>
          <strong>Contenu d&apos;exemple.</strong> Ce lieu n&apos;est pas encore partenaire : capacités,
          prix, espaces et menus sont fictifs et seront remplacés par les informations validées avec
          l&apos;établissement.
        </>
      )}
      {photosReelles ? " Les photos sont de vraies photos Akesso." : " Les photos Akesso arrivent bientôt."}
    </p>
  );
}
