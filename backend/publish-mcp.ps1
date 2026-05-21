# CVP AgentHub — Publica um server.js no backend Sentinela
#
# Uso:
#   .\publish-mcp.ps1 -McpId 1 -Versao "1.1.0" -Script ".\mcp-sqlserver-sentinela\server.js"
#   .\publish-mcp.ps1 -McpId 2 -Versao "1.0.0" -Script ".\mcp-datadiscovery\server.js"
#
# O arquivo e salvo como VARBINARY no banco (cvp_agent.TB_MCP).
# O CVP AgentHub baixa automaticamente na proxima inicializacao se a versao for diferente.

param(
    [Parameter(Mandatory)][int]    $McpId,
    [Parameter(Mandatory)][string] $Versao,
    [Parameter(Mandatory)][string] $Script,
    [string] $ApiBaseUrl = "http://servicosstdev.caixavidaeprevidencia.intranet"
)

$ErrorActionPreference = 'Stop'

$scriptPath = Resolve-Path $Script

if (-not (Test-Path $scriptPath)) {
    Write-Error "Arquivo nao encontrado: $scriptPath"
    exit 1
}

Write-Host "Publicando MCP ID=$McpId versao=$Versao ..."
Write-Host "  Arquivo : $scriptPath"
Write-Host "  API     : $ApiBaseUrl"

$url = "$ApiBaseUrl/api/mcps/$McpId/artefato?versao=$Versao"

try {
    $response = Invoke-RestMethod `
        -Uri $url `
        -Method Post `
        -InFile $scriptPath `
        -ContentType "application/javascript" `
        -Headers @{ "Accept" = "application/json" }

    Write-Host ""
    Write-Host "Publicado com sucesso!" -ForegroundColor Green
    if ($response.mensagens) {
        Write-Host "  $($response.mensagens[0].descricao)"
    }
} catch {
    Write-Error "Falha ao publicar: $($_.Exception.Message)"
    if ($_.Exception.Response) {
        $reader = [System.IO.StreamReader]::new($_.Exception.Response.GetResponseStream())
        Write-Error $reader.ReadToEnd()
    }
    exit 1
}
