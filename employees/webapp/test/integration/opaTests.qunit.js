/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["asanchez/employees/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
