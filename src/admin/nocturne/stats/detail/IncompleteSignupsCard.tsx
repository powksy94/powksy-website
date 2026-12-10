import { formatNumber, formatPercent } from "../../shared/format";
import { periodPhrase } from "./periods";
import type { Period } from "./periods";

interface Props {
    incomplete: number
    completed: number   // finished sign-ups over the same period (sum of the age slices)
    period: Period
}

export default function IncompleteSignupsCard({ incomplete, completed, period }: Props) {
    const allSignups = incomplete + completed
    // No share when nobody signed up at all, rather than a misleading 0 %
    const share = allSignups > 0 ? incomplete / allSignups : null

    return (
        <section className="rounded-2xl p-4 md:p-5 border" style={{ backgroundColor: '#110018', borderColor: '#7B00D420' }}>
            <h2 className="text-sm font-medium" style={{ color: '#9B7DB8' }}>Inscriptions inachevées</h2>

            <div className="flex items-baseline flex-wrap gap-x-3 gap-y-1 mt-2">
                <p className="text-3xl font-bold text-white tracking-tight">{formatNumber(incomplete)}</p>
                <p className="text-xs" style={{ color: '#C4A8E0' }}>
                    {share !== null && `${formatPercent(share)} des inscriptions `}
                    {periodPhrase(period)}
                </p>
            </div>

            <p className="text-xs mt-3" style={{ color: '#7B5590' }}>
                Comptes créés sans avoir terminé l'inscription, exclus des graphiques.
            </p>
        </section>
    )
}
