// A nyilvános szótár a leckék szavait témánként csoportosítja.
const germanGlossary = categories.flatMap((title, id) => {
  const entries = dictionary.flat().filter(row => row[0] === id)
  if (!title || !entries.length) return []
  const rows = [{cells: ['Német', 'Magyar', 'Kiejtés'].map(b => [{b}])}]
  for (const [, de, hu, pronunciation] of entries) {
    rows.push({cells: [[de], [hu], [pronunciation || '']]})
  }
  return [{title, tables: [{rows}]}]
})
