'use client'

interface DynamicFieldProps {
  field: {
    name: string
    label: string
    type: string
  }
  register: (name: string) => Record<string, unknown>
  errors: Record<string, { message?: string }>
}

export function DynamicField({ field, register, errors }: DynamicFieldProps) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-navy-700">{field.label}</label>
      <input 
        {...register(field.name)} 
        type={field.type} 
        className="w-full p-2 border rounded"
      />
      {errors[field.name] && <p className="text-red-500 text-xs">{errors[field.name].message}</p>}
    </div>
  )
}