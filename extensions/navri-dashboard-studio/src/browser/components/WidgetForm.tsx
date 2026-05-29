import * as React from 'react';
import {
    DashboardDataFunction, DashboardDataProduct,
    CreateWidgetRequest, CreateDataFunctionRequest,
    WidgetType, SemanticBinding
} from '../../common/dashboard-studio-types';

interface WidgetFormProps {
    dataFunctions: DashboardDataFunction[];
    dataProducts: DashboardDataProduct[];
    onAddWidget: (req: CreateWidgetRequest) => Promise<void>;
    onCreateDataFunction: (req: CreateDataFunctionRequest) => Promise<void>;
    loading: boolean;
}

const WIDGET_TYPES: Array<{ value: WidgetType; label: string; icon: string }> = [
    { value: 'bar_chart',      label: 'Barras',   icon: '▊' },
    { value: 'line_chart',     label: 'Linha',    icon: '📈' },
    { value: 'pie_chart',      label: 'Pizza',    icon: '◔' },
    { value: 'kpi_card',       label: 'KPI',      icon: '⬛' },
    { value: 'table',          label: 'Tabela',   icon: '⊞' },
    { value: 'cohort_heatmap', label: 'Heatmap',  icon: '⬜' },
];

export function WidgetForm({ dataFunctions, dataProducts, onAddWidget, onCreateDataFunction, loading }: WidgetFormProps): React.ReactElement {
    const [tab, setTab] = React.useState<'add_widget' | 'new_function'>('add_widget');

    return (
        <div className='ds-widget-form'>
            <div className='ds-form-tabs'>
                <button className={`ds-form-tab ${tab === 'add_widget' ? 'active' : ''}`} onClick={() => setTab('add_widget')}>
                    + Widget
                </button>
                <button className={`ds-form-tab ${tab === 'new_function' ? 'active' : ''}`} onClick={() => setTab('new_function')}>
                    + Data Function
                </button>
            </div>

            {tab === 'add_widget' && (
                <AddWidgetTab
                    dataFunctions={dataFunctions}
                    onSubmit={onAddWidget}
                    loading={loading}
                />
            )}
            {tab === 'new_function' && (
                <NewFunctionTab
                    dataProducts={dataProducts}
                    onSubmit={onCreateDataFunction}
                    onSuccess={() => setTab('add_widget')}
                    loading={loading}
                />
            )}
        </div>
    );
}

// ─── Add Widget Tab ───────────────────────────────────────────────────────────

function AddWidgetTab({ dataFunctions, onSubmit, loading }: {
    dataFunctions: DashboardDataFunction[];
    onSubmit: (req: CreateWidgetRequest) => Promise<void>;
    loading: boolean;
}): React.ReactElement {
    const [title, setTitle] = React.useState('');
    const [widgetType, setWidgetType] = React.useState<WidgetType>('bar_chart');
    const [fnKey, setFnKey] = React.useState('');
    const [xAxis, setXAxis] = React.useState('');
    const [yAxis, setYAxis] = React.useState('');
    // cohort_heatmap
    const [cohortKey, setCohortKey] = React.useState('');
    const [periodKey, setPeriodKey] = React.useState('');
    const [valueKey, setValueKey] = React.useState('');
    const [error, setError] = React.useState('');
    const [submitting, setSubmitting] = React.useState(false);

    const selectedFn = dataFunctions.find(f => f.functionKey === fnKey);
    const availableCols = selectedFn?.outputContractJson?.columns?.map(c => c.name) ?? [];
    const isCohort = widgetType === 'cohort_heatmap';

    const resetFields = (): void => {
        setTitle(''); setFnKey(''); setXAxis(''); setYAxis('');
        setCohortKey(''); setPeriodKey(''); setValueKey('');
    };

    const handleSubmit = async (): Promise<void> => {
        if (!title.trim()) { setError('Informe o título do widget.'); return; }
        if (!fnKey) { setError('Selecione uma Data Function.'); return; }
        setError('');
        setSubmitting(true);
        try {
            const binding: SemanticBinding = {};
            if (isCohort) {
                if (cohortKey) binding.cohortKey = cohortKey;
                if (periodKey) binding.periodKey = periodKey;
                if (valueKey)  binding.valueKey  = valueKey;
            } else {
                if (xAxis) binding.xAxis = xAxis;
                if (yAxis) binding.yAxis = yAxis;
            }
            await onSubmit({
                title: title.trim(),
                widgetType,
                dataFunctionKey: fnKey,
                semanticBindingJson: Object.keys(binding).length > 0 ? binding : undefined,
                sortOrder: 0
            });
            resetFields();
        } catch (e: any) {
            setError(e?.message ?? 'Erro ao adicionar widget.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className='ds-form-section'>
            <div className='ds-field'>
                <label className='ds-label'>Título</label>
                <input className='ds-input' value={title} onChange={e => setTitle(e.target.value)}
                    placeholder='Ex: Vendas por Produto' maxLength={200} />
            </div>

            <div className='ds-field'>
                <label className='ds-label'>Tipo de Gráfico</label>
                <div className='ds-type-grid'>
                    {WIDGET_TYPES.map(wt => (
                        <button key={wt.value}
                            className={`ds-type-btn ${widgetType === wt.value ? 'active' : ''}`}
                            onClick={() => setWidgetType(wt.value)}>
                            <span className='ds-type-icon'>{wt.icon}</span>
                            <span>{wt.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className='ds-field'>
                <label className='ds-label'>Data Function</label>
                <select className='ds-select' value={fnKey} onChange={e => { setFnKey(e.target.value); setXAxis(''); setYAxis(''); }}>
                    <option value=''>Selecione...</option>
                    {dataFunctions.map(f => (
                        <option key={f.functionKey} value={f.functionKey}>{f.title} ({f.functionKey})</option>
                    ))}
                </select>
            </div>

            {availableCols.length > 0 && !isCohort && (
                <div className='ds-bindings'>
                    <div className='ds-field'>
                        <label className='ds-label'>Eixo X / Label</label>
                        <select className='ds-select' value={xAxis} onChange={e => setXAxis(e.target.value)}>
                            <option value=''>Auto</option>
                            {availableCols.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div className='ds-field'>
                        <label className='ds-label'>Eixo Y / Valor</label>
                        <select className='ds-select' value={yAxis} onChange={e => setYAxis(e.target.value)}>
                            <option value=''>Auto</option>
                            {availableCols.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                </div>
            )}

            {isCohort && (
                <div className='ds-bindings'>
                    <div style={{ fontSize: '10px', color: '#666', marginBottom: '6px' }}>
                        Formato esperado: dados em formato longo (uma linha por safra+mês).
                    </div>
                    <div className='ds-field'>
                        <label className='ds-label'>Coluna Safra (linhas)</label>
                        <select className='ds-select' value={cohortKey} onChange={e => setCohortKey(e.target.value)}>
                            <option value=''>Auto (col 0)</option>
                            {availableCols.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div className='ds-field'>
                        <label className='ds-label'>Coluna Mês de Vida (colunas)</label>
                        <select className='ds-select' value={periodKey} onChange={e => setPeriodKey(e.target.value)}>
                            <option value=''>Auto (col 1)</option>
                            {availableCols.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div className='ds-field'>
                        <label className='ds-label'>Coluna Valor (células)</label>
                        <select className='ds-select' value={valueKey} onChange={e => setValueKey(e.target.value)}>
                            <option value=''>Auto (col 2)</option>
                            {availableCols.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                </div>
            )}

            {error && <div className='ds-form-error'>{error}</div>}

            <button className='ds-btn ds-btn-primary' onClick={handleSubmit}
                disabled={loading || submitting}>
                {submitting ? 'Adicionando...' : 'Adicionar Widget'}
            </button>

            {isCohort && <CohortHeatmapGuide />}
        </div>
    );
}

// ─── Guia do Heatmap de Coortes ───────────────────────────────────────────────

const COHORT_EXAMPLE_SQL = `WITH
Meses AS (
  SELECT 1 AS N UNION ALL SELECT 2  UNION ALL SELECT 3
  UNION ALL SELECT 4  UNION ALL SELECT 5  UNION ALL SELECT 6
  -- ... até 24
),
Contratos AS (
  SELECT
    YEAR(DTA_VENDA)  AS ANO_VENDA,
    MONTH(DTA_VENDA) AS MES_VENDA,
    DTA_VENDA,
    DTA_CANCELAMENTO,
    DATEDIFF(MONTH, DTA_VENDA,
      DATEADD(DAY, 1 - DAY(GETDATE()), CAST(GETDATE() AS DATE))
    ) AS MES_VIDA_ATUAL
  FROM SUA_TABELA
  WHERE DTA_VENDA IS NOT NULL
)
SELECT
  CAST(c.ANO_VENDA AS VARCHAR) + '-'
    + RIGHT('0' + CAST(c.MES_VENDA AS VARCHAR), 2) AS COHORT_MES_ANO,
  m.N                                               AS MES_DESDE_VENDA,
  ROUND(
    SUM(CASE
      WHEN c.DTA_CANCELAMENTO IS NULL
        OR DATEDIFF(MONTH, c.DTA_VENDA, c.DTA_CANCELAMENTO) >= m.N
      THEN 1.0 ELSE 0
    END) / NULLIF(COUNT(*), 0) * 100, 2)           AS PCT_RETENCAO
FROM Contratos c
CROSS JOIN Meses m
WHERE m.N <= c.MES_VIDA_ATUAL
GROUP BY c.ANO_VENDA, c.MES_VENDA, m.N
ORDER BY c.ANO_VENDA, c.MES_VENDA, m.N`;

function CohortHeatmapGuide(): React.ReactElement {
    const [open, setOpen] = React.useState(false);
    const [copied, setCopied] = React.useState(false);

    function copySQL(): void {
        try {
            (navigator as any).clipboard?.writeText(COHORT_EXAMPLE_SQL)
                .then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); })
                .catch(() => fallbackCopy());
        } catch { fallbackCopy(); }
    }

    function fallbackCopy(): void {
        const el = document.createElement('textarea');
        el.value = COHORT_EXAMPLE_SQL;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }

    return (
        <div style={{ marginTop: '12px', border: '1px solid #2a2a2a', borderRadius: '6px', overflow: 'hidden' }}>
            <button
                onClick={() => setOpen(v => !v)}
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', background: '#1a1a2e', border: 'none', color: '#7986cb', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}
            >
                <span>📊 Como criar a Data Function para o Heatmap</span>
                <span style={{ fontSize: '10px', color: '#555' }}>{open ? '▲ fechar' : '▼ ver guia'}</span>
            </button>

            {open && (
                <div style={{ padding: '10px 12px', background: '#131320', fontSize: '11px', color: '#aaa', lineHeight: '1.6' }}>
                    <p style={{ margin: '0 0 8px', color: '#ccc', fontWeight: 600 }}>Formato esperado (3 colunas obrigatórias):</p>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '10px', fontSize: '10px' }}>
                        <thead>
                            <tr>
                                {['Coluna', 'Tipo', 'Exemplo', 'Descrição'].map(h => (
                                    <th key={h} style={{ padding: '4px 6px', background: '#1e1e3a', color: '#7986cb', textAlign: 'left', borderBottom: '1px solid #2a2a2a' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                ['COHORT_MES_ANO', 'string', '2024-05', 'Safra no formato YYYY-MM'],
                                ['MES_DESDE_VENDA', 'inteiro', '1, 2, 3…', 'Mês de vida do contrato'],
                                ['PCT_RETENCAO', 'decimal', '99.68', 'Valor da célula (ex: % retenção)'],
                            ].map(([col, tipo, ex, desc]) => (
                                <tr key={col}>
                                    <td style={{ padding: '3px 6px', color: '#81c784', fontFamily: 'monospace', borderBottom: '1px solid #1a1a1a' }}>{col}</td>
                                    <td style={{ padding: '3px 6px', color: '#ffb74d', borderBottom: '1px solid #1a1a1a' }}>{tipo}</td>
                                    <td style={{ padding: '3px 6px', color: '#ccc', borderBottom: '1px solid #1a1a1a' }}>{ex}</td>
                                    <td style={{ padding: '3px 6px', color: '#888', borderBottom: '1px solid #1a1a1a' }}>{desc}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <span style={{ color: '#ccc', fontWeight: 600 }}>Exemplo de query SQL:</span>
                        <button onClick={copySQL} style={{ background: '#1e1e3a', border: '1px solid #3a3a5a', color: copied ? '#81c784' : '#7986cb', fontSize: '10px', padding: '2px 8px', borderRadius: '3px', cursor: 'pointer' }}>
                            {copied ? '✓ Copiado!' : 'Copiar SQL'}
                        </button>
                    </div>
                    <pre style={{ margin: 0, padding: '8px', background: '#0d0d1a', borderRadius: '4px', color: '#90caf9', fontSize: '9.5px', overflowX: 'auto', lineHeight: '1.5', whiteSpace: 'pre', border: '1px solid #1e1e3a' }}>
                        {COHORT_EXAMPLE_SQL}
                    </pre>

                    <div style={{ marginTop: '8px', color: '#666', fontSize: '10px' }}>
                        💡 Substitua <span style={{ color: '#ffb74d' }}>SUA_TABELA</span>, <span style={{ color: '#ffb74d' }}>DTA_VENDA</span> e <span style={{ color: '#ffb74d' }}>DTA_CANCELAMENTO</span> pelos campos da sua tabela.
                        A diagonal (borda branca) marca automaticamente o mês atual de cada safra.
                    </div>
                </div>
            )}
        </div>
    );
}

// ─── New Function Tab ─────────────────────────────────────────────────────────

function NewFunctionTab({ dataProducts, onSubmit, onSuccess, loading }: {
    dataProducts: DashboardDataProduct[];
    onSubmit: (req: CreateDataFunctionRequest) => Promise<void>;
    onSuccess: () => void;
    loading: boolean;
}): React.ReactElement {
    const [key, setKey] = React.useState('');
    const [title, setTitle] = React.useState('');
    const [server, setServer] = React.useState('');
    const [database, setDatabase] = React.useState('');
    const [sql, setSql] = React.useState('SELECT TOP 100\n  *\nFROM ');
    const [error, setError] = React.useState('');
    const [submitting, setSubmitting] = React.useState(false);

    const fillFromProduct = (productKey: string): void => {
        const p = dataProducts.find(dp => dp.productKey === productKey);
        if (!p) return;
        setServer(p.sourceServer);
        setDatabase(p.sourceDatabase);
        setSql(`SELECT TOP 100\n  *\nFROM [${p.sourceSchema}].[${p.objectName}]`);
    };

    const handleSubmit = async (): Promise<void> => {
        if (!key.trim()) { setError('Informe a chave da função (slug único).'); return; }
        if (!title.trim()) { setError('Informe o título.'); return; }
        if (!server.trim()) { setError('Informe o servidor SQL.'); return; }
        if (!database.trim()) { setError('Informe o banco de dados.'); return; }
        if (!sql.trim()) { setError('Informe a query SQL.'); return; }
        setError('');
        setSubmitting(true);
        try {
            await onSubmit({ functionKey: key.trim(), title: title.trim(), sqlQuery: sql.trim(), targetServer: server.trim(), targetDatabase: database.trim() });
            setKey(''); setTitle(''); setSql('SELECT TOP 100\n  *\nFROM ');
            onSuccess();
        } catch (e: any) {
            setError(e?.message ?? 'Erro ao criar Data Function.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className='ds-form-section'>
            {dataProducts.length > 0 && (
                <div className='ds-field'>
                    <label className='ds-label'>Partir de um Produto de Dados</label>
                    <select className='ds-select' defaultValue='' onChange={e => fillFromProduct(e.target.value)}>
                        <option value=''>Selecionar produto...</option>
                        {dataProducts.map(p => (
                            <option key={p.productKey} value={p.productKey}>{p.displayName}</option>
                        ))}
                    </select>
                </div>
            )}

            <div className='ds-field'>
                <label className='ds-label'>Chave (slug único)</label>
                <input className='ds-input' value={key} onChange={e => setKey(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '_'))}
                    placeholder='ex: vendas_por_produto' maxLength={100} />
            </div>

            <div className='ds-field'>
                <label className='ds-label'>Título</label>
                <input className='ds-input' value={title} onChange={e => setTitle(e.target.value)}
                    placeholder='Vendas por Produto' maxLength={200} />
            </div>

            <div className='ds-field-row'>
                <div className='ds-field'>
                    <label className='ds-label'>Servidor SQL</label>
                    <input className='ds-input' value={server} onChange={e => setServer(e.target.value)} placeholder='SQL14\DMCVP' />
                </div>
                <div className='ds-field'>
                    <label className='ds-label'>Banco</label>
                    <input className='ds-input' value={database} onChange={e => setDatabase(e.target.value)} placeholder='DMDB47' />
                </div>
            </div>

            <div className='ds-field'>
                <label className='ds-label'>Query SQL (somente SELECT)</label>
                <textarea className='ds-textarea' value={sql} onChange={e => setSql(e.target.value)} rows={6} spellCheck={false} />
            </div>

            {error && <div className='ds-form-error'>{error}</div>}

            <button className='ds-btn ds-btn-primary' onClick={handleSubmit}
                disabled={loading || submitting}>
                {submitting ? 'Criando...' : 'Criar Data Function'}
            </button>
        </div>
    );
}
