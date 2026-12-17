/*
 * Blue agent (Warehouse Stationery) test config, twg-dev only.
 * Same shape as agent-configs.js so response-timer.js and session-ids.js work unchanged.
 */
(function (global) {
    'use strict';
    const SITE = 'https://twg--agentforce.sandbox.my.site.com/ESWTWGAGWSLWeb1797487858139';
    const CONFIG = {
        orgId: '00DBn00000BpIe5',
        deploymentName: 'TWG_AG_WSL_Web',
        siteUrl: SITE,
        scrt2URL: 'https://twg--agentforce.sandbox.my.salesforce-scrt.com',
        bootstrapJs: SITE + '/assets/js/bootstrap.min.js',
        prechat: {}
    };
    global.__navMode = 'wsl';
    global.AgentConfigs = {
        all: { wsl: CONFIG },
        configFor: function () { return CONFIG; },
        active: function () { return CONFIG; },
        deploymentFor: function () { return CONFIG.deploymentName; },
        prechatFor: function () { return CONFIG.prechat; }
    };
})(window);
