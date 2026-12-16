/**
 * The urgency block. Red label, one serif rule line, the signs as a real list,
 * a full-width tel:112 control, and the skin-colour note as quieter secondary text.
 */
export function UrgencyBlock({
  rule,
  signs,
  skinNote = true,
}: {
  rule: string;
  signs: string[];
  skinNote?: boolean;
}) {
  // The rule line already says the headline sign. Never print it twice.
  const list = signs.filter((s) => s.trim().toLowerCase() !== rule.trim().toLowerCase());

  return (
    <section className="urgent" aria-label="Get help now">
      <span className="label">Get help now if</span>
      <p className="rule">{rule}</p>
      <ul>
        {list.map((s) => {
          const [lead, ...rest] = s.split(':');
          const hasLead = rest.length > 0 && lead.length < 40;
          return (
            <li key={s}>
              {hasLead ? (
                <>
                  <strong>{lead}:</strong>
                  {rest.join(':')}
                </>
              ) : (
                s
              )}
            </li>
          );
        })}
      </ul>
      <a className="call" href="tel:112">
        Call 112 now
      </a>
      {skinNote && (
        <p className="skin">
          On brown or black skin, paleness, jaundice and blue lips are easier to see in the palms, the
          soles, the lips and the inside of the eyelids than on the face.
        </p>
      )}
    </section>
  );
}
