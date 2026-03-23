/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["scannerbarcode/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
