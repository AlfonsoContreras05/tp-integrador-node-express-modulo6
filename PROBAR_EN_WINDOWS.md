# Prueba rápida en Windows

Desde PowerShell, ubicado en la carpeta del proyecto:

```powershell
npm install
Copy-Item .env.example .env -ErrorAction SilentlyContinue
npm run dev
```

Sin cerrar esa terminal, abre otra PowerShell en la misma carpeta y ejecuta:

```powershell
Invoke-WebRequest http://localhost:3000/ | Select-Object StatusCode
Invoke-RestMethod http://localhost:3000/status
Invoke-RestMethod http://localhost:3000/status
Get-Content .\logs\log.txt -Tail 10
```

También puedes abrir en el navegador:

- `http://localhost:3000/`
- `http://localhost:3000/status`

Con esas visitas se generan los registros necesarios para `logs/log.txt`.
