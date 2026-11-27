import { partners, people, references } from "../content";
import { Section } from "../components/ui";

export function Team() {
  return (
    <>
      <Section title="Team" lede="COSMO team, IBISC Laboratory, Université d'Évry Paris-Saclay.">
        <div className="people">
          {people.map((p) => (
            <div className="person" key={p.name}>
              <img className="avatar" src={p.photo} alt={p.name} width={84} height={84} loading="lazy" />
              <span className="role">{p.role}</span>
              <h3>{p.name}</h3>
              <p>{p.affiliation}</p>
              <a className="orcid" href={`https://orcid.org/${p.orcid}`}>
                {p.orcid}
              </a>
            </div>
          ))}
        </div>
        <h3 className="sub center">Partners</h3>
        <div className="partners">
          {partners.map((p) => (
            <a key={p.name} href={p.url} title={p.name}>
              <img src={p.logo} alt={p.name} />
            </a>
          ))}
        </div>
      </Section>

      <Section title="Key references">
        <ol className="refs">
          {references.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
      </Section>
    </>
  );
}
