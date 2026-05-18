/********************************************************************************
 * Copyright (C) 2020 EclipseSource and others.
 *
 * This program and the accompanying materials are made available under the
 * terms of the MIT License, which is available in the project root.
 *
 * SPDX-License-Identifier: MIT
 ********************************************************************************/

import { WindowService } from '@theia/core/lib/browser/window/window-service';
import * as React from 'react';
import { getBrandingVariant } from './theia-ide-config';

export interface ExternalBrowserLinkProps {
    text: string;
    url: string;
    windowService: WindowService;
}

export function renderProductName(): React.ReactNode {
    const variant = getBrandingVariant();
    const suffix = variant !== 'stable' ? ` ${variant.charAt(0).toUpperCase() + variant.slice(1)}` : '';
    return <h1>CVP <span className="gs-blue-header">AgentHub</span>{suffix}</h1>;
}

function BrowserLink(props: ExternalBrowserLinkProps): JSX.Element {
    return <a
        role={'button'}
        tabIndex={0}
        href={props.url}
        target='_blank'
    >
        {props.text}
    </a>;
}

export function renderWhatIs(windowService: WindowService): React.ReactNode {
    return <div className='gs-section'>
        <h3 className='gs-section-header'>
            O que é o CVP Agent Studio?
        </h3>
        <div>
            O CVP Agent Studio é a plataforma agêntica da CAIXA Vida e Previdência,
            projetada para permitir que áreas de negócio criem e gerenciem seus próprios agentes de IA
            sem necessidade de conhecimento técnico aprofundado.
        </div>
        <div>
            A plataforma opera em modo <strong>Local First</strong>, garantindo que todo o processamento
            e os dados permaneçam dentro do ambiente seguro da CVP, sem dependência de controle externo.
        </div>
    </div>;
}

export function renderExtendingCustomizing(windowService: WindowService): React.ReactNode {
    return <div className='gs-section'>
        <h3 className='gs-section-header'>
            Criando Agentes e Skills
        </h3>
        <div>
            Utilize o <strong>Agent Builder</strong> para criar agentes personalizados para sua área de negócio.
            Cada agente pode ter skills, ferramentas e fontes de dados associadas, tudo configurável
            através de uma interface intuitiva.
        </div>
        <div>
            As skills são blocos reutilizáveis de lógica que podem ser combinados para criar
            fluxos de trabalho automatizados adaptados às necessidades da CVP.
        </div>
    </div>;
}

export function renderSupport(windowService: WindowService): React.ReactNode {
    return <div className='gs-section'>
        <h3 className='gs-section-header'>
            Suporte
        </h3>
        <div>
            Para suporte técnico ou dúvidas sobre o CVP Agent Studio, entre em contato com a equipe
            de tecnologia da CAIXA Vida e Previdência através dos canais internos de atendimento.
        </div>
    </div>;
}

export function renderTickets(windowService: WindowService): React.ReactNode {
    return <div className='gs-section'>
        <h3 className='gs-section-header'>
            Reportar Problemas
        </h3>
        <div>
            Para reportar bugs ou solicitar novas funcionalidades no CVP Agent Studio,
            utilize o sistema interno de chamados da CVP ou contate a equipe de desenvolvimento.
        </div>
    </div>;
}

export function renderSourceCode(windowService: WindowService): React.ReactNode {
    return <div className='gs-section'>
        <h3 className='gs-section-header'>
            Plataforma
        </h3>
        <div>
            O CVP Agent Studio é construído sobre o framework Navri Agentic Workspace,
            uma plataforma open source para criação de workspaces agênticos.
        </div>
    </div>;
}

export function renderDocumentation(windowService: WindowService): React.ReactNode {
    return <div className='gs-section'>
        <h3 className='gs-section-header'>
            Documentação
        </h3>
        <div>
            Consulte a documentação interna da CVP para aprender a criar agentes,
            configurar skills e integrar fontes de dados ao CVP Agent Studio.
        </div>
    </div>;
}

export function renderCollaboration(windowService: WindowService): React.ReactNode {
    return <div className='gs-section'>
        <h3 className='gs-section-header'>
            Colaboração
        </h3>
        <div>
            O CVP Agent Studio permite que múltiplas áreas de negócio colaborem na criação
            e compartilhamento de agentes e skills dentro do ambiente seguro da CVP.
        </div>
    </div>;
}

export function renderDownloads(): React.ReactNode {
    return <div className='gs-section'>
        <h3 className='gs-section-header'>
            Atualizações
        </h3>
        <div className='gs-action-container'>
            O CVP Agent Studio é atualizado pela equipe de tecnologia da CAIXA Vida e Previdência.
            As atualizações são distribuídas através dos canais internos de TI.
        </div>
    </div>;
}
