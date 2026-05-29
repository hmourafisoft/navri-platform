import '../../src/browser/style/dashboard-studio.css';

import { ContainerModule } from '@theia/core/shared/inversify';
import {
    bindViewContribution,
    FrontendApplicationContribution,
    WidgetFactory
} from '@theia/core/lib/browser';

import { DashboardStudioPanelWidget } from './widgets/dashboard-studio-panel-widget';
import { DashboardStudioContribution } from './navri-dashboard-studio-contribution';
import { DashboardStudioApiService } from './services/dashboard-studio-api-service';

export default new ContainerModule(bind => {
    bind(DashboardStudioApiService).toSelf().inSingletonScope();

    bindViewContribution(bind, DashboardStudioContribution);
    bind(FrontendApplicationContribution).toService(DashboardStudioContribution);

    bind(DashboardStudioPanelWidget).toSelf();
    bind(WidgetFactory).toDynamicValue(context => ({
        id: DashboardStudioPanelWidget.ID,
        createWidget: () => context.container.get(DashboardStudioPanelWidget)
    })).inSingletonScope();
});
