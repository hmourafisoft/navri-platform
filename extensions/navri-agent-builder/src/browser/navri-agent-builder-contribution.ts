import { injectable } from '@theia/core/shared/inversify';
import { AbstractViewContribution, FrontendApplication, FrontendApplicationContribution } from '@theia/core/lib/browser';
import { NavriAgentBuilderWidget } from './navri-agent-builder-widget';

@injectable()
export class NavriAgentBuilderContribution
    extends AbstractViewContribution<NavriAgentBuilderWidget>
    implements FrontendApplicationContribution {

    constructor() {
        super({
            widgetId: NavriAgentBuilderWidget.ID,
            widgetName: NavriAgentBuilderWidget.LABEL,
            defaultWidgetOptions: {
                area: 'left',
                rank: 400
            },
            toggleCommandId: 'navri.agentBuilder.toggle'
        });
    }

    async initializeLayout(_app: FrontendApplication): Promise<void> {
        await this.openView({ activate: false, reveal: false });
    }
}
