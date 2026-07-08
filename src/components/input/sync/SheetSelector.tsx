export function SheetSelector({ sheets, onSelect }: any) {
  return (
    <select onChange={(e) => onSelect(e.target.value)} className="w-full p-2 border rounded">
      <option value="">Pilih Sheet...</option>
      {sheets.map((s: string) => <option key={s} value={s}>{s}</option>)}
    </select>
  )
}