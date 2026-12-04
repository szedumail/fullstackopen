import { useState, useEffect } from 'react'
import countryService from './services/countries'
import Country from './components/Country'

const App = () => {
  const [countries, setCountries] = useState([])
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    countryService.getAll().then(setCountries)
  }, [])

  const matches = query
    ? countries.filter(c =>
        c.name.common.toLowerCase().includes(query.toLowerCase())
      )
    : []

  const handleQuery = (event) => {
    setQuery(event.target.value)
    setSelected(null)
  }

  let result = null
  if (selected) {
    result = <Country country={selected} />
  } else if (matches.length > 10) {
    result = <div>Too many matches, specify another filter</div>
  } else if (matches.length === 1) {
    result = <Country country={matches[0]} />
  } else {
    result = matches.map(c => (
      <div key={c.cca3}>
        {c.name.common}{' '}
        <button onClick={() => setSelected(c)}>show</button>
      </div>
    ))
  }

  return (
    <div>
      find countries <input value={query} onChange={handleQuery} />
      {result}
    </div>
  )
}

export default App
