/** Rejoué à chaque changement de page : fondu d'arrivée du contenu (l'en-tête et le pied restent fixes). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="fondu-page">{children}</div>;
}
