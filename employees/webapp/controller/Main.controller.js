sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function(Controller){
    return Controller.extend("aasanchez.employees.controller.Main", {

        onInit : function (){
            var oView = this.getView();
            
            var oJSONModelEmp = new sap.ui.model.json.JSONModel();
            oJSONModelEmp.loadData("../model/json/Employees.json");
            oView.setModel(oJSONModelEmp, "JSONEmployees");

            var oJSONModelCount = new sap.ui.model.json.JSONModel();
            oJSONModelCount.loadData("../model/json/Countries.json");
            oView.setModel(oJSONModelCount, "JSONCountries");

            var oJSONModelLayout = new sap.ui.model.json.JSONModel();
            oJSONModelLayout.loadData("../model/json/Layout.json");
            oView.setModel(oJSONModelLayout, "JSONLayout");

            var oJSONModelConfig = new sap.ui.model.json.JSONModel({
                visibleID : true,
                visibleName : true,
                visibleCountry : true,
                visibleCity : false,
                visibleBtnShowCity : true,
                visibleBtnHideCity : false
            });

            oView.setModel(oJSONModelConfig, "JSONConfig");

            this._bus = sap.ui.getCore().getEventBus();

            this._bus.subscribe("flexible", "showEmployee", this.showEmployeeDetails, this);
        },

        showEmployeeDetails : function(category, nameEvent, path){

            var detailView = this.getView().byId("detailEmployee");
            detailView.bindElement("JSONEmployees>" + path); 
            this.getView().getModel("JSONLayout").setProperty("/ActiveKey", "TwoColumnsMidExpanded");

            var incidenceModel = new sap.ui.model.json.JSONModel([]);
            detailView.setModel(incidenceModel, "incidenceModel");
            detailView.byId("tableIncidence").removeAllContent();
        },
    });
});