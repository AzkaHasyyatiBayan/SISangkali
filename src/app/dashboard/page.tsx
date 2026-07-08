'use client'

import { SummaryCard } from '../../components/dashboard/SummaryCard'
import { ActivityChart } from '../../components/dashboard/ActivityChart'
import { VillageChart } from '../../components/dashboard/VillageChart'
import { TopStuntingTable } from '../../components/dashboard/TopStuntingTable'
import { QuickActions } from '../../components/dashboard/QuickActions'
import { Users, TrendingUp, AlertTriangle, MapPin } from 'lucide-react'

export default function DashboardPage() {
  // Dummy data untuk sekarang
  const stats = {
    totalBalita: 1250,
    stuntingCases: 87,
    activeVillages: 10,
    monthlyGrowth: 12.5,
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy-900">Dashboard CKG</h1>
          <p className="text-navy-600 mt-1">Contribution of Growth - Monitoring Stunting</p>
        </div>
        <QuickActions />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard
          title="Total Balita"
          value={stats.totalBalita}
          icon={Users}
          trend="+5.2%"
          color="blue"
        />
        <SummaryCard
          title="Kasus Stunting"
          value={stats.stuntingCases}
          icon={AlertTriangle}
          trend="-2.1%"
          color="red"
        />
        <SummaryCard
          title="Desa Aktif"
          value={stats.activeVillages}
          icon={MapPin}
          trend="+1"
          color="green"
        />
        <SummaryCard
          title="Pertumbuhan Bulanan"
          value={`${stats.monthlyGrowth}%`}
          icon={TrendingUp}
          trend="+3.4%"
          color="purple"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActivityChart />
        <VillageChart />
      </div>

      {/* Top Stunting Table */}
      <TopStuntingTable />
    </div>
  )
}