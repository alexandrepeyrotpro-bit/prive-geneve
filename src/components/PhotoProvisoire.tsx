/**
 * Emplacement des photos Akesso. En attendant les vrais shootings,
 * on affiche un aplat de la couleur de la maquette avec une mention claire.
 */
export function PhotoProvisoire({
  teinte = "#d9c9b2",
  legende,
  className = "",
}: {
  teinte?: string;
  legende?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={legende ?? "Photo à venir"}
      className={`relative overflow-hidden rounded-[16px] ${className}`}
      style={{ backgroundColor: teinte }}
    >
      {legende ? (
        <span className="absolute bottom-3 left-3 rounded-full bg-white/70 px-3 py-1 text-[11px] font-semibold text-etiquette">
          {legende}
        </span>
      ) : null}
    </div>
  );
}
