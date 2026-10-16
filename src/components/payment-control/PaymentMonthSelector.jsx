import React from 'react'
import { Calendar, RefreshCw } from 'lucide-react'
import { getMonthName } from '../../utils/payment/paymentUtils'
import SystemSelect from '../common/SystemSelect'

const PaymentMonthSelector = ({
  selectedMonth,
  selectedYear,
  onMonthChange,
  onYearChange,
  onRefresh,
  isRefreshing = false,
}) => {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex items-center gap-4">
        <Calendar className="w-5 h-5 text-gray-500" />
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Mes:</label>
          <SystemSelect
            value={selectedMonth}
            onChange={(e) => onMonthChange(parseInt(e.target.value))}
            className="px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
              <option key={month} value={month}>
                {getMonthName(month)}
              </option>
            ))}
          </SystemSelect>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Año:</label>
          <SystemSelect
            value={selectedYear}
            onChange={(e) => onYearChange(parseInt(e.target.value))}
            className="px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - 2 + i).map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </SystemSelect>
        </div>
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="ml-auto px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          {isRefreshing ? 'Actualizando...' : 'Actualizar'}
        </button>
      </div>
    </div>
  )
}

export default PaymentMonthSelector
