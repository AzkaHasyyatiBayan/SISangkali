import * as XLSX from 'xlsx'
const wb = XLSX.utils.book_new()
const ws = XLSX.utils.aoa_to_sheet([['NIK', 'NAMA', 'BB', 'TB']])
XLSX.utils.book_append_sheet(wb, ws, 'CKG')
XLSX.writeFile(wb, 'public/templates/ckg_template.xlsx')