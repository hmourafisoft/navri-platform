import { injectable } from '@theia/core/shared/inversify';
import { AbstractViewContribution, FrontendApplication, FrontendApplicationContribution } from '@theia/core/lib/browser';
import { NavriPanelWidget } from './navri-panel-widget';

@injectable()
export class NavriPanelContribution
    extends AbstractViewContribution<NavriPanelWidget>
    implements FrontendApplicationContribution {

    constructor() {
        super({
            widgetId: NavriPanelWidget.ID,
            widgetName: NavriPanelWidget.LABEL,
            defaultWidgetOptions: {
                area: 'left',
                rank: 500
            },
            toggleCommandId: 'navri.panel.toggle'
        });
    }

    async initializeLayout(_app: FrontendApplication): Promise<void> {
        await this.openView({ activate: false, reveal: false });
    }
}
