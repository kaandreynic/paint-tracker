'use client'

import { useState, useEffect } from 'react'

export default function EditPaintModal({ paint, onClose, onSave }) {
  const [form, setForm] = useState({ name: '', color: '', volume: '', quantity: '', expiry_date: '' })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (paint) setForm({ name: paint.name || '', color: paint.color || '', volume: paint.volume || '', quantity: paint.quantity || '', expiry_date: paint.expiry_date ? paint.expiry_date.split('T')[0] : '' })
  }, [paint])

  if (!paint) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await onSave(paint.id, form)
    setLoading(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
      <div className="card w-full max-w-md">
        <div className="flex justify-between mb-4">
          <h2 className="text-lg font-semibold">Редактировать</h2>
          <button onClick={onClose} className="text-gray-400 text-2xl">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Наименование</label>
            <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-apple" required />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Цвет</label>
            <input type="text" value={form.color} onChange={e => setForm({...form, color: e.target.value})} className="input-apple" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Объем (л)</label>
              <input type="number" step="0.1" value={form.volume} onChange={e => setForm({...form, volume: e.target.value})} className="input-apple" required />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Кол-во (шт)</label>
              <input type="number" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} className="input-apple" required />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Срок годности</label>
            <input type="date" value={form.expiry_date} onChange={e => setForm({...form, expiry_date: e.target.value})} className="input-apple" required />
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Отмена</button>
            <button type="submit" disabled={loading} className="btn-primary flex-1">Сохранить</button>
          </div>
        </form>
      </div>
    </div>
  )
}