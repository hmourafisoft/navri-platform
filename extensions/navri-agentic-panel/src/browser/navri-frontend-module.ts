import '../../src/browser/style/navri-panel.css';

import { ContainerModule } from '@theia/core/shared/inversify';
import {
    bindViewContribution,
    FrontendApplicationContribution,
    WidgetFactory
} from '@theia/core/lib/browser';
import { NavriPanelWidget } from './navri-panel-widget';
import { NavriPanelContribution } from './navri-panel-contribution';
import { NavriApiService } from './navri-api-service';

export default new ContainerModule(bind => {
    bind(NavriApiService).toSelf().inSingletonScope();

    bindViewContribution(bind, NavriPanelContribution);
    bind(FrontendApplicationContribution).toService(NavriPanelContribution);

    bind(NavriPanelWidget).toSelf();
    bind(WidgetFactory).toDynamicValue(context => ({
        id: NavriPanelWidget.ID,
        createWidget: () => context.container.get(NavriPanelWidget)
    })).inSingletonScope();
});
