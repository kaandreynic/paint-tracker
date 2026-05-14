'use client'

import { useState, useEffect, useMemo } from 'react'
import Header from '@/components/Header'
import PaintForm from '@/components/PaintForm'
import PaintList from '@/components/PaintList'
import EditPaintModal from '@/components/EditPaintModal'

export default function Home() {
  const [paints, setPaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingPaint, setEditingPaint] = useState(null)
  const [searchName, setSearchName] = useState('')
  const [volumeFilter, setVolumeFilter] = useState('all')
  const [expiryFilter, setExpiryFilter] = useState('all')

  useEffect(() => { fetchPaints() }, [])

  const fetchPaints = async () => {
    try {
      const res = await fetch('/api/paints')
      setPaints(await res.json())
    } catch (e) {} 
    finally { setLoading(false) }
  }

  const filteredPaints = useMemo(() => {
    let result = [...paints]
    if (searchName.trim()) {
      result = result.filter(p => p.name.toLowerCase().includes(searchName.toLowerCase()) || p.color.toLowerCase().includes(searchName.toLowerCase()))
    }
    if (volumeFilter !== 'all') {
      if (volumeFilter === 'small') result = result.filter(p => p.volume <= 1)
      if (volumeFilter === 'medium') result = result.filter(p => p.volume > 1 && p.volume <= 5)
      if (volumeFilter === 'large') result = result.filter(p => p.volume > 5)
    }
    if (expiryFilter !== 'all') {
      const now = new Date()
      if (expiryFilter === 'expired') result = result.filter(p => new Date(p.expiry_date) < now)
      if (expiryFilter === 'valid') result = result.filter(p => new Date(p.expiry_date) > now)
    }
    return result
  }, [paints, searchName, volumeFilter, expiryFilter])

  const handleAddPaint = async (fd) => {
    await fetch('/api/paints', { method: 'POST', body: fd })
    fetchPaints()
  }

  const handleEdit = (paint) => setEditingPaint(paint)

  const handleSaveEdit = async (id, data) => {
    await fetch('/api/paints', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, ...data }) })
    fetchPaints()
  }

  const handleDelete = async (id) => {
    if (!confirm('Удалить запись?')) return
    await fetch('/api/paints', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    fetchPaints()
  }

  const handleExportExcel = async () => {
    const res = await fetch('/api/export?format=excel')
    const blob = await res.blob()
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'paints.xlsx'
    a.click()
  }

  const handleExportPdf = () => {
    import('jspdf').then(({ default: jsPDF }) => {
      const doc = new jsPDF('p', 'mm', 'a4')
      
      const paintsToExport = filteredPaints.length > 0 ? filteredPaints : paints
      let y = 15

      doc.setFontSize(18)
      doc.setTextColor(0, 122, 255)
      doc.text('Учет краски', 15, y)
      y += 10

      // Загружаем фото и добавляем карточки
      let loaded = 0
      paintsToExport.forEach((p, i) => {
        const addCard = (imgData) => {
          if (y > 245) {
            doc.addPage()
            y = 15
          }

          doc.setDrawColor(56, 56, 58)
          doc.roundedRect(10, y, 190, 50, 4, 4, 'S')

          let tx = 14
          if (imgData) {
            doc.addImage(imgData, 'JPEG', 14, y + 5, 20, 20)
            tx = 38
          }

          doc.setFontSize(12)
          doc.setTextColor(255, 255, 255)
          doc.text(String(p.name), tx, y + 8)

          doc.setFontSize(10)
          doc.setTextColor(150)
          doc.text(String(p.color), tx, y + 15)

          doc.setFontSize(10)
          doc.setTextColor(200)
          doc.text(p.volume + ' л | ' + p.quantity + ' шт', tx, y + 22)

          const expDate = new Date(p.expiry_date)
          doc.setTextColor(expDate < new Date() ? '#ff4444' : '#44ff44')
          doc.text('Годен до: ' + expDate.toLocaleDateString('ru-RU'), tx, y + 29)

          doc.setFontSize(8)
          doc.setTextColor(100)
          doc.text('ID: ' + p.id.substring(0, 8), tx, y + 36)

          y += 54
        }

        if (p.photo_url) {
          const img = new Image()
          img.crossOrigin = 'anonymous'
          img.onload = () => {
            const canvas = document.createElement('canvas')
            canvas.width = img.width
            canvas.height = img.height
            const ctx = canvas.getContext('2d')
            ctx.drawImage(img, 0, 0)
            addCard(canvas.toDataURL('image/jpeg', 0.7))
          }
          img.onerror = () => addCard(null)
          img.src = p.photo_url
        } else {
          addCard(null)
        }
      })

      // Сохраняем после загрузки всех фото
      setTimeout(() => doc.save('paints.pdf'), 1000)
    })
  }

  return (
    <div className="min-h-screen">
      <Header onExportExcel={handleExportExcel} onExportPdf={handleExportPdf} />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[400px,1fr] gap-8">
          <div className="space-y-4">
            <PaintForm onSubmit={handleAddPaint} />
            <div className="card space-y-4">
              <h3 className="font-semibold">Фильтры</h3>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Поиск</label>
                <input type="text" value={searchName} onChange={e => setSearchName(e.target.value)} className="input-apple" placeholder="Название или цвет..." />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Объем</label>
                <select value={volumeFilter} onChange={e => setVolumeFilter(e.target.value)} className="input-apple">
                  <option value="all">Все</option>
                  <option value="small">До 1 л</option>
                  <option value="medium">1-5 л</option>
                  <option value="large">Более 5 л</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Срок годности</label>
                <select value={expiryFilter} onChange={e => setExpiryFilter(e.target.value)} className="input-apple">
                  <option value="all">Все</option>
                  <option value="expired">Просроченные</option>
                  <option value="valid">Действующие</option>
                </select>
              </div>
              <button onClick={() => { setSearchName(''); setVolumeFilter('all'); setExpiryFilter('all') }} className="btn-secondary w-full text-sm">Сбросить фильтры</button>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-6">Записи ({filteredPaints.length})</h2>
            {loading ? <div className="text-center py-12"><div className="animate-spin w-8 h-8 border-2 border-[#007aff] border-t-transparent rounded-full mx-auto"/></div> : <PaintList paints={filteredPaints} onDelete={handleDelete} onEdit={handleEdit} />}
          </div>
        </div>
      </main>
      {editingPaint && <EditPaintModal paint={editingPaint} onClose={() => setEditingPaint(null)} onSave={handleSaveEdit} />}
    </div>
  )
}