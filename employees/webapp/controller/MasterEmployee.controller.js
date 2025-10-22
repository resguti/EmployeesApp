sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageToast"
], 
/**
 * 
 * @param {typeof sap.ui.core.mvc.Controller} Controller 
 */

    function (Controller, Filter, FilterOperator, MessageToast){
        "use strict";
        function onInit() {
            this._bus = sap.ui.getCore().getEventBus();
        };

        function onFilter (){
            var oJSONCountries = this.getView().getModel("JSONCountries").getData();

            var filters = [];

            if (oJSONCountries.EmployeeId !== "") {
                filters.push(new Filter("EmployeeID", FilterOperator.EQ, oJSONCountries.EmployeeId));
            }

            if (oJSONCountries.CountryKey !== "") {
                filters.push(new Filter("Country", FilterOperator.EQ, oJSONCountries.CountryKey));
            }

            var oList = this.getView().byId("employeeTable");
            var oBinding = oList.getBinding("items");
            oBinding.filter(filters);
        };

        function onClear (){
            var oModel = this.getView().getModel("JSONCountries");
            oModel.setProperty("/EmployeeId", "");
            oModel.setProperty("/CountryKey", "");
        };

        function showPCode (oEvent){
            var itemPressed = oEvent.getSource();
            var oContext = itemPressed.getBindingContext("JSONEmployees");
            var objectContext = oContext.getObject();

            MessageToast.show(objectContext.PostalCode);
        }

        function onShowCity(){
            var oJSONModelConfig = this.getView().getModel("JSONConfig");
            oJSONModelConfig.setProperty("/visibleCity", true);
            oJSONModelConfig.setProperty("/visibleBtnShowCity", false);
            oJSONModelConfig.setProperty("/visibleBtnHideCity", true);
        };

        function onHideCity (){
            var oJSONModelConfig = this.getView().getModel("JSONConfig");
            oJSONModelConfig.setProperty("/visibleCity", false);
            oJSONModelConfig.setProperty("/visibleBtnShowCity", true);
            oJSONModelConfig.setProperty("/visibleBtnHideCity", false);
        };

        // function showOrders (oEvent){
        //     var ordersTable = this.getView().byId("ordersTable");
        //     ordersTable.destroyItems();

        //     var itemPressed = oEvent.getSource();
        //     var oContext = itemPressed.getBindingContext("JSONEmployees");

        //     var objectContext = oContext.getObject();
        //     var orders = objectContext.Orders;

        //     // var ordersItems = [];

        //     // for (var i in orders) {
        //     //     ordersItems.push(new sap.m.ColumnListItem({
        //     //         cells : [
        //     //             new sap.m.Label({text : orders[i].OrderID}),
        //     //             new sap.m.Label({text : orders[i].Freight}),
        //     //             new sap.m.Label({text : orders[i].ShipAddress})
        //     //         ]
        //     //     }));
                
        //     // }

        //     // var newTable = new sap.m.Table({
        //     //     width : "auto",
        //     //     columns: [
        //     //         new sap.m.Column({header : new sap.m.Label({text : "{i18n>orderID}"})}),
        //     //         new sap.m.Column({header : new sap.m.Label({text : "{i18n>freight}"})}),
        //     //         new sap.m.Column({header : new sap.m.Label({text : "{i18n>shipAddress}"})})
        //     //     ],
        //     //     items : ordersItems
        //     // }).addStyleClass("sapUiSmallMargin");

        //     // ordersTable.addItem(newTable);

        //     var newTableJSON = new sap.m.Table();
        //     newTableJSON.setWidth("auto");
        //     newTableJSON.addStyleClass("sapUiSmallMargin");

        //     var columnOrderID = new sap.m.Column();
        //     var labelOrderID = new sap.m.Label();
        //     labelOrderID.bindProperty("text", "i18n>orderID");
        //     columnOrderID.setHeader(labelOrderID);
        //     newTableJSON.addColumn(columnOrderID);

        //     var columnFreight = new sap.m.Column();
        //     var labelFreight = new sap.m.Label();
        //     labelFreight.bindProperty("text", "i18n>freight");
        //     columnFreight.setHeader(labelFreight);
        //     newTableJSON.addColumn(columnFreight);

        //     var columnShipAddress = new sap.m.Column();
        //     var labelShipAddress = new sap.m.Label();
        //     labelShipAddress.bindProperty("text", "i18n>shipAddress");
        //     columnShipAddress.setHeader(labelShipAddress);
        //     newTableJSON.addColumn(columnShipAddress);

        //     var columnListItem = new sap.m.ColumnListItem();

        //     var cellOrderID = new sap.m.Label();
        //     cellOrderID.bindProperty("text", "JSONEmployees>OrderID");
        //     columnListItem.addCell(cellOrderID);

        //     var cellFreight = new sap.m.Label();
        //     cellFreight.bindProperty("text", "JSONEmployees>Freight");
        //     columnListItem.addCell(cellFreight);

        //     var cellShipAddress = new sap.m.Label();
        //     cellShipAddress.bindProperty("text", "JSONEmployees>ShipAddress");
        //     columnListItem.addCell(cellShipAddress);

        //     var oBindingInfo = {
        //          model : "JSONEmployees",
        //          path : "Orders",
        //          template : columnListItem
        //     };

        //     newTableJSON.bindAggregation("items", oBindingInfo);
        //     newTableJSON.bindElement("JSONEmployees>" + oContext.getPath());

        //     ordersTable.addItem(newTableJSON);
        // };

        function onCloseOrders (){
            this._oDialogOrders.close();
        };

        var Main = Controller.extend("asanchez.employees.controller.MasterEmployee", {});

        Main.prototype.showOrders = function (oEvent){
            var iconPressed = oEvent.getSource();
            var oContext = iconPressed.getBindingContext("JSONEmployees");
            
            if(!this._oDialogOrders){
                this._oDialogOrders = sap.ui.xmlfragment("asanchez.employees.fragment.DialogOrders", this);
                this.getView().addDependent(this._oDialogOrders);
            };

            //Binding context
            this._oDialogOrders.bindElement("JSONEmployees>" + oContext.getPath());
            this._oDialogOrders.open();
        };

        Main.prototype.showEmployee =  function (oEvent){
            var path = oEvent.getSource().getBindingContext("JSONEmployees").getPath();
            this._bus.publish("flexible", "showEmployee", path);
        };
        

        Main.prototype.onValidate = function (){
            var inputEmployee = this.byId("inputEmployee");
            var valueEmployee = inputEmployee.getValue();

            if (valueEmployee.length === 6) {
                //inputEmployee.setDescription("OK");
                this.byId("labelCountry").setVisible(true);
                this.byId("inputCountry").setVisible(true);
            } else {
                //inputEmployee.setDescription("Not OK");
                this.byId("labelCountry").setVisible(false);
                this.byId("inputCountry").setVisible(false);
            }
        };

     
        
        Main.prototype.onInit = onInit;
        Main.prototype.onFilter = onFilter;
        Main.prototype.onClear = onClear;
        Main.prototype.showPCode = showPCode;
        Main.prototype.onShowCity = onShowCity;
        Main.prototype.onHideCity = onHideCity;
        Main.prototype.onCloseOrders = onCloseOrders;
        return Main;
    });
