# setup.ps1
mkdir src\app\api\paints, src\app\api\export, src\components, src\lib, public\uploads -Force

$pkg = @'
{
  "name": "paint-tracker",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "exceljs": "^4.4.0",
    "uuid": "^9.0.0"
  },
  "devDependencies": {
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    "tailwindcss": "^3.3.6"
  }
}
'@
[System.IO.File]::WriteAllText("$pwd\package.json", $pkg, [System.Text.UTF8Encoding]::new($false))

Write-Host "Файлы созданы. Устанавливаю зависимости..." -ForegroundColor Green
npm install
Write-Host "Готово! Запускаю..." -ForegroundColor Green
npm run dev