const Country = ({ country }) => (
  <div>
    <h2>{country.name.common}</h2>
    <div>capital {(country.capital || []).join(', ')}</div>
    <div>area {country.area}</div>
    <h3>languages</h3>
    <ul>
      {Object.values(country.languages || {}).map(lang => (
        <li key={lang}>{lang}</li>
      ))}
    </ul>
    <img src={country.flags.png} alt={country.flags.alt || `flag of ${country.name.common}`} width="150" />
  </div>
)

export default Country
