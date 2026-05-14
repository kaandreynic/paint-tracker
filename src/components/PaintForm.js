'use client'

import { useState } from 'react'

export default function PaintForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', color: '', volume: '', quantity: '', expiry_date: '' })
  const [photo, setPhoto] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)

  const handlePhoto = (e) => {
    const file = e.target.files[0]
    if (file) {
      setPhoto(file)
      const reader = new FileReader()
      reader.onloadend = () => setPreview(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const fd = new FormData()
    fd.append('name', form.name)
    fd.append('color', form.color)
    fd.append('volume', form.volume)
    fd.append('quantity', form.quantity)
    fd.append('expiry_date', form.expiry_date)
    if (photo) fd.append('photo', photo)
    await onSubmit(fd)
    setForm({ name: '', color: '', volume: '', quantity: '', expiry_date: '' })
    setPhoto(null)
    setPreview(null)
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <h2 className="text-lg font-semibold">Добавить краску</h2>
      <div>
        <label className="block text-sm text-gray-400 mb-1">Фото</label>
        <input type="file" accept="image/*" capture="environment" onChange={handlePhoto} className="hidden" id="photo" />
        <label htmlFor="photo" className="cursor-pointer">
          <div className="w-24 h-24 bg-[#2c2c2e] rounded-xl flex items-center justify-center border-2 border-dashed border-[#38383a] hover:border-[#007aff]">
            {preview ? <img src={preview} className="w-full h-full object-cover rounded-xl" /> : <span className="text-3xl text-[#007aff]">+</span>}
          </div>
        </label>
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1">Наименование</label>
        <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-apple" placeholder="Например: Tikkurila" required />
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1">Цвет</label>
        <input type="text" value={form.color} onChange={e => setForm({...form, color: e.target.value})} className="input-apple" placeholder="Например: Белый" required />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">Объем (л)</label>
          <input type="number" step="0.1" value={form.volume} onChange={e => setForm({...form, volume: e.target.value})} className="input-apple" placeholder="2.7" required />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Кол-во (шт)</label>
          <input type="number" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} className="input-apple" placeholder="3" required />
        </div>
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1">Срок годности</label>
        <input type="date" value={form.expiry_date} onChange={e => setForm({...form, expiry_date: e.target.value})} className="input-apple" required />
      </div>
      <button type="submit" disabled={loading} className="btn-primary w-full">{loading ? 'Добавление...' : 'Добавить'}</button>
    </form>
  )
}