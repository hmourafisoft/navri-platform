# CVP AgentHub — Setup Script
# Executa uma vez após clonar/extrair o repositório em qualquer máquina.
# Atualiza os caminhos absolutos no settings.json com base na localização real do repositório.

$ErrorActionPreference = 'Stop'

# Diretório raiz do repositório (onde este script está)
$ROOT = $PSScriptRoot -replace '\\', '/'

Write-Host ""
Write-Host "CVP AgentHub — Setup" -ForegroundColor Cyan
Write-Host "Raiz do repositório: $ROOT" -ForegroundColor Gray
Write-Host ""

# ─── Atualizar settings.json ──────────────────────────────────────────────────
$settingsPath = "$PSScriptRoot\theia-app\applications\electron\data\user-data\settings.json"

if (-not (Test-Path $settingsPath)) {
    Write-Host "ERRO: settings.json não encontrado em $settingsPath" -ForegroundColor Red
    exit 1
}

$settings = Get-Content $settingsPath -Raw | ConvertFrom-Json

# Atualiza os args dos MCP servers
$settings.'ai-features.mcp.mcpServers'.'sentinela-sqlserver'.args = @(
    "$ROOT/backend/mcp-sqlserver-sentinela/server.js"
)
$settings.'ai-features.mcp.mcpServers'.'cvp-datadiscovery'.args = @(
    "$ROOT/backend/mcp-datadiscovery/server.js"
)

$settings | ConvertTo-Json -Depth 10 | Set-Content $settingsPath -Encoding UTF8

Write-Host "OK  settings.json atualizado com caminhos desta maquina." -ForegroundColor Green

# ─── Instalar dependências do Theia ──────────────────────────────────────────
Write-Host ""
Write-Host "Instalando dependencias do Theia (pode demorar alguns minutos)..." -ForegroundColor Cyan

$theiaPath = "$PSScriptRoot\theia-app"
Set-Location $theiaPath
cmd /c "yarn install --frozen-lockfile 2>&1"

if ($LASTEXITCODE -ne 0) {
    Write-Host "AVISO: yarn install retornou codigo $LASTEXITCODE" -ForegroundColor Yellow
} else {
    Write-Host "OK  Dependencias instaladas." -ForegroundColor Green
}

# ─── Resumo ───────────────────────────────────────────────────────────────────
Write-Host ""
Write-Host "Setup concluido!" -ForegroundColor Green
Write-Host ""
Write-Host "Para iniciar a plataforma:" -ForegroundColor Cyan
Write-Host "  cd $theiaPath" -ForegroundColor White
Write-Host "  cmd /c yarn start" -ForegroundColor White
Write-Host ""
