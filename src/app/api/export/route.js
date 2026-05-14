import { NextResponse } from 'next/server';
import { getAllPaints } from '@/lib/db';
import ExcelJS from 'exceljs';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const format = searchParams.get('format') || 'excel';
  const paints = getAllPaints();

  if (format === 'pdf') {
    // Для PDF возвращаем данные как JSON, генерация будет на клиенте
    return NextResponse.json(paints);
  }

  // Excel экспорт
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Краски');
  worksheet.columns = [
    { header: 'Наименование', key: 'name', width: 30 },
    { header: 'Цвет', key: 'color', width: 20 },
    { header: 'Объем (л)', key: 'volume', width: 15 },
    { header: 'Количество', key: 'quantity', width: 15 },
    { header: 'Срок годности', key: 'expiry_date', width: 20 },
    { header: 'Дата добавления', key: 'created_at', width: 20 }
  ];
  paints.forEach(p => worksheet.addRow(p));
  worksheet.getRow(1).font = { bold: true };
  
  const buffer = await workbook.xlsx.writeBuffer();
  return new NextResponse(buffer, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': 'attachment; filename=paints.xlsx'
    }
  });
}