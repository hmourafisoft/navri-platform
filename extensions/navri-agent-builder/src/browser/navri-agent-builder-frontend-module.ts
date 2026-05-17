import '../../src/browser/style/navri-agent-builder.css';

import { ContainerModule } from '@theia/core/shared/inversify';
import {
    bindViewContribution,
    FrontendApplicationContribution,
    WidgetFactory
} from '@theia/core/lib/browser';
import { NavriAgentBuilderWidget } from './navri-agent-builder-widget';
import { NavriAgentBuilderContribution } from './navri-agent-builder-contribution';
import { NavriAgentBuilderService } from './navri-agent-builder-service';

export default new ContainerModule(bind => {
    bind(NavriAgentBuilderService).toSelf().inSingletonScope();

    bindViewContribution(bind, NavriAgentBuilderContribution);
    bind(FrontendApplicationContribution).toService(NavriAgentBuilderContribution);

    bind(NavriAgentBuilderWidget).toSelf();
    bind(WidgetFactory).toDynamicValue(context => ({
        id: NavriAgentBuilderWidget.ID,
        createWidget: () => context.container.get(NavriAgentBuilderWidget)
    })).inSingletonScope();
});
