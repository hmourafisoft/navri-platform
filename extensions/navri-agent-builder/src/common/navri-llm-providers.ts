/**
 * Abstraction layer de LLM Providers do Navri.
 *
 * A plataforma NÃO está acoplada a nenhum provider específico.
 * Claude, Azure OpenAI, OpenAI, Gemini e modelos locais são
 * intercambiáveis sem alterar agentes ou skills.
 *
 * A LLM recebe um prompt montado pelo orquestrador e retorna texto.
 * Ela não conhece agentes, skills ou o modelo operacional do Navri.
 */

export interface LLMOptions {
    temperature?: number;
    maxTokens?: number;
    systemPrompt?: string;
    stopSequences?: string[];
}

export interface LLMResponse {
    content: string;
    model: string;
    inputTokens?: number;
    outputTokens?: number;
    cached?: boolean;
}

export interface ILLMProvider {
    readonly id: string;
    readonly displayName: string;
    isAvailable(): Promise<boolean>;
    complete(prompt: string, options?: LLMOptions): Promise<LLMResponse>;
    stream(prompt: string, options?: LLMOptions): AsyncIterable<string>;
}

// ─── Mock Provider (MVP / Desenvolvimento) ───────────────────────────────────

export class MockLLMProvider implements ILLMProvider {
    readonly id = 'mock';
    readonly displayName = 'Mock LLM (Desenvolvimento)';

    async isAvailable(): Promise<boolean> {
        return true;
    }

    async complete(prompt: string, _options?: LLMOptions): Promise<LLMResponse> {
        return {
            content: `[Mock] Resposta simulada para: "${prompt.substring(0, 80)}..."`,
            model: 'mock-v1',
            inputTokens: prompt.length,
            outputTokens: 50,
        };
    }

    async *stream(_prompt: string): AsyncIterable<string> {
        yield '[Mock] ';
        yield 'Resposta ';
        yield 'simulada.';
    }
}

// ─── Providers Futuros (Phase 2+) ────────────────────────────────────────────
// Implementar quando necessário — sem acoplar a plataforma a nenhum deles.

/*
export class ClaudeProvider implements ILLMProvider { ... }
export class AzureOpenAIProvider implements ILLMProvider { ... }
export class OpenAIProvider implements ILLMProvider { ... }
export class GeminiProvider implements ILLMProvider { ... }
export class OllamaProvider implements ILLMProvider { ... }
*/

// ─── Registry de Providers ───────────────────────────────────────────────────

export class LLMProviderRegistry {
    private providers = new Map<string, ILLMProvider>();

    register(provider: ILLMProvider): void {
        this.providers.set(provider.id, provider);
    }

    get(id: string): ILLMProvider | undefined {
        return this.providers.get(id);
    }

    list(): ILLMProvider[] {
        return Array.from(this.providers.values());
    }

    static createDefault(): LLMProviderRegistry {
        const registry = new LLMProviderRegistry();
        registry.register(new MockLLMProvider());
        return registry;
    }
}
