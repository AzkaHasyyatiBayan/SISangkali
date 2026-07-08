'use client'
import { DataTable } from '../../../components/common/DataTable'
import { ColumnDef } from '@tanstack/react-table'

interface UploadPreviewProps {
  data: any[]
  activity: string
}

export function UploadPreview({ data, activity }: UploadPreviewProps) {
  const columns: ColumnDef<any>[] = [
    { accessorKey: 'nik', header: 'NIK' },
    { accessorKey: 'nama', header: 'Nama' },
    { accessorKey: activity === 'ckg' ? 'beratBadan' : 'gulaDarahPuasa', header: activity === 'ckg' ? 'BB (kg)' : 'Gula Darah' },
  ]

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-navy-900">Preview Data ({data.length} baris)</h3>
      <DataTable data={data} columns={columns} />
    </div>
  )
}