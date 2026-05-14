'use client'

export default function PaintList({ paints, onDelete, onEdit }) {
  if (!paints.length) return <div className="card text-center py-12 text-gray-400">Нет записей</div>
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {paints.map(p => (
        <div key={p.id} className="card hover:border-[#007aff] group">
          {p.photo_url && <img src={p.photo_url} className="w-full h-48 object-cover rounded-t-2xl -mx-6 -mt-6 mb-4" />}
          <div className="flex justify-between">
            <h3 className="font-semibold text-lg">{p.name}</h3>
            <span className="text-xs text-gray-500">ID: {p.id.substring(0, 8)}</span>
          </div>
          <p className="text-gray-400">{p.color}</p>
          <div className="flex gap-4 text-sm mt-2">
            <span>{p.volume} л</span>
            <span>{p.quantity} шт</span>
          </div>
          <p className={`text-sm mt-1 ${new Date(p.expiry_date) < new Date() ? 'text-red-500' : 'text-green-400'}`}>
            Годен до: {new Date(p.expiry_date).toLocaleDateString('ru-RU')}
          </p>
          <div className="flex gap-2 mt-2 opacity-0 group-hover:opacity-100">
            <button onClick={() => onEdit(p)} className="text-[#007aff] text-sm">Ред.</button>
            <button onClick={() => onDelete(p.id)} className="text-red-500 text-sm">Удалить</button>
          </div>
        </div>
      ))}
    </div>
  )
}