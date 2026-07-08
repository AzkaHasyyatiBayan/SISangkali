export function SyncStatus({ lastSync, status }: any) {
  return (
    <div className={`p-3 rounded ${status === 'success' ? 'bg-green-50 text-green-700' : 'bg-gray-50 text-gray-700'}`}>
      <p className="font-medium">Status: {status || 'Belum sync'}</p>
      {lastSync && <p className="text-xs">Terakhir sync: {new Date(lastSync).toLocaleString()}</p>}
    </div>
  )
}