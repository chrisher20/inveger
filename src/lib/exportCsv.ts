/**
 * Genera y descarga un archivo CSV a partir de un arreglo de objetos.
 * @param filename - Nombre del archivo sin extensión
 * @param headers - Cabeceras del CSV { key: campo del objeto, label: texto de la columna }
 * @param rows - Arreglo de objetos con los datos
 */
export function descargarCsv<T extends object>(
  filename: string,
  headers: { key: keyof T; label: string }[],
  rows: T[]
): void {
  const escape = (valor: unknown): string => {
    const str = valor === null || valor === undefined ? '' : String(valor)
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return '"' + str.replace(/"/g, '""') + '"'
    }
    return str
  }

  const lineas: string[] = []
  // Fila de cabeceras
  lineas.push(headers.map(h => escape(h.label)).join(','))
  // Filas de datos
  for (const row of rows) {
    lineas.push(headers.map(h => escape((row as Record<PropertyKey, unknown>)[h.key])).join(','))
  }

  // BOM para que Excel abra correctamente con tildes y caracteres especiales
  const bom = '\uFEFF'
  const contenido = bom + lineas.join('\r\n')

  const blob = new Blob([contenido], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${filename}.csv`
  link.click()
  URL.revokeObjectURL(url)
}
