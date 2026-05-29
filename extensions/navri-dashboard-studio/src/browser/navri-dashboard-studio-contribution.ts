import { injectable } from '@theia/core/shared/inversify';
import { AbstractViewContribution, FrontendApplication, FrontendApplicationContribution } from '@theia/core/lib/browser';
import { DashboardStudioPanelWidget } from './widgets/dashboard-studio-panel-widget';

@injectable()
export class DashboardStudioContribution
    extends AbstractViewContribution<DashboardStudioPanelWidget>
    implements FrontendApplicationContribution {

    constructor() {
        super({
            widgetId: DashboardStudioPanelWidget.ID,
            widgetName: DashboardStudioPanelWidget.LABEL,
            defaultWidgetOptions: {
                area: 'left',
                rank: 600
            },
            toggleCommandId: 'navri.dashboard-studio.toggle'
        });
    }

    async initializeLayout(_app: FrontendApplication): Promise<void> {
        await this.openView({ activate: false, reveal: false });
    }

    async onStart(_app: FrontendApplication): Promise<void> {
        await this.openView({ activate: false, reveal: false });
    }
}
