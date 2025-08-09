import React from "react";
import "./reports.scss";
import "devextreme/dist/css/dx.common.css";
import "devextreme/dist/css/dx.light.css";

import DataGrid, {
  Export,
  Column,
  Pager,
  Paging,
  FilterRow,
  HeaderFilter,
  Scrolling,
  TotalItem,
  Summary,
  Format,
} from "devextreme-react/data-grid";
import CustomStore from "devextreme/data/custom_store";
import { baseAxios } from "../../utils/config.js";

// function adjustToLocalDate(data) {
//   var formattedTime = data.value
//   formattedTime = new Date(data.value).toLocaleDateString(`en-us`, {year: `2-digit`, month: `numeric`, day: `numeric`})
//   return `${formattedTime}`
// }
function adjustToLocalTime(data) {
  var formattedTime = data.value;
  formattedTime = new Date(data.value).toLocaleTimeString(`en-us`, {
    hour: `numeric`,
    minute: `2-digit`,
  });
  return `${formattedTime}`;
}
function addDollarSign(data) {
  var cost = data.value;
  if (cost == "undefined" || cost == undefined || cost < 0.01) {
    cost = 0.0;
  }
  return `$${cost}`;
}

export default function Reports(props) {
  const api = "/transactions"; //Uses Development SQL transaction

  const dataSource = new CustomStore({
    load: function () {
      return baseAxios.get(api).then((result) => {
        return result.data.transactions;
      });
    },
  });
  const dataSource2 = new CustomStore({
    load: function () {
      return baseAxios.get(api).then((result) => {
        return result.data.transactions;
      });
    },
  });
  const orderDateFormat = "M/d/yy";

  return (
    <React.Fragment>
      <h2 className={"content-block"}>Transactions</h2>
      <p className="content-block">Raw transactions dump.</p>
      {/* <Suspense fallback={<LoadIndicator />} > */}
      <DataGrid
        //dataSource={service.getSales()}
        dataSource={dataSource}
        //keyExpr="id"
        //keyExpr="transaction_id"
        className={"dx-card wide-card"}
        showBorders={true}
        //focusedRowEnabled={true}
        defaultFocusedRowIndex={0}
        columnAutoWidth={true}
        columnHidingEnabled={true}
        allowColumnResizing={true}
      >
        <Paging defaultPageSize={25} />
        <Pager showPageSizeSelector={true} showInfo={true} />
        <FilterRow visible={true} />
        <HeaderFilter visible={true} />
        {/* <Editing mode="row" allowUpdating={true} allowAdding={true} allowDeleting={true}></Editing> */}
        <Scrolling mode="standard" />

        <Column dataField={"org_name"} fixed={true} visible={true} />
        <Column dataField={"location_name"} caption={"Salon"} fixed={true} />
        <Column dataField={"user_name"} fixed={true} />
        <Column
          dataField={"transaction_entry_start"}
          caption={"Start"}
          sortOrder={"desc"}
          sortIndex={2}
          customizeText={adjustToLocalTime}
        />
        <Column dataField={"transaction_client_name"} caption={"Client Name"} />
        {/* <Column dataField={'recipe_id'} hidingPriority={0} /> */}
        {/* <Column dataField={'transaction_id'} hidingPriority={1} /> */}

        <Column
          dataField={"transaction_start"}
          caption={"Date"}
          dataType={"date"}
          fixed={true}
          sortOrder={"desc"}
          sortIndex={1}
          format={orderDateFormat}
          //customizeText={adjustToLocalDate}
        />
        <Column
          dataField={"transaction_end"}
          caption={"End"}
          customizeText={adjustToLocalTime}
          hidingPriority={1}
        />
        <Column dataField={"product_alias"} caption={`Product`} />
        <Column
          dataField={"transaction_entry_product_amount"}
          hidingPriority={3}
          caption={"Amount (g)"}
          dataType={"number"}
          alignment={"left"}
        >
          <Format type="fixedPoint" precision={2} />
        </Column>
        <Column
          dataField={"transaction_waste"}
          hidingPriority={3}
          caption={"Waste (g)"}
          dataType={"number"}
          alignment={"left"}
        >
          <Format type="fixedPoint" precision={2} />
        </Column>
        <Column
          dataField={"product_cost"}
          dataType={"currency"}
          customizeText={addDollarSign}
        >
          <Format type="fixedPoint" precision={2} />
        </Column>
        <Export enabled={true} allowExportSelectedData={false} />
        <Summary>
          <TotalItem
            column={"product_cost"}
            summaryType={"sum"}
            alignment={"left"}
          >
            <Format type="fixedPoint" precision={2} />
          </TotalItem>
        </Summary>
      </DataGrid>
      <DataGrid
        //dataSource={service.getSales()}
        dataSource={dataSource2}
        //keyExpr="id"
        //keyExpr="transaction_id"
        className={"dx-card wide-card"}
        showBorders={true}
        //focusedRowEnabled={true}
        defaultFocusedRowIndex={0}
        columnAutoWidth={true}
        columnHidingEnabled={true}
        allowColumnResizing={true}
      >
        <Paging defaultPageSize={25} />
        <Pager showPageSizeSelector={true} showInfo={true} />
        <FilterRow visible={true} />
        <HeaderFilter visible={true} />
        {/* <Editing mode="row" allowUpdating={true} allowAdding={true} allowDeleting={true}></Editing> */}
        <Scrolling mode="standard" />

        <Column dataField={"org_name"} fixed={true} visible={true} />
        <Column dataField={"location_name"} caption={"Salon"} fixed={true} />
        <Column dataField={"user_name"} fixed={true} />
        <Column
          dataField={"transaction_entry_start"}
          caption={"Start"}
          sortOrder={"desc"}
          sortIndex={2}
          customizeText={adjustToLocalTime}
        />
        <Column dataField={"transaction_client_name"} caption={"Client Name"} />
        {/* <Column dataField={'recipe_id'} hidingPriority={0} /> */}
        {/* <Column dataField={'transaction_id'} hidingPriority={1} /> */}

        <Column
          dataField={"transaction_start"}
          caption={"Date"}
          dataType={"date"}
          fixed={true}
          sortOrder={"desc"}
          sortIndex={1}
          format={orderDateFormat}
          //customizeText={adjustToLocalDate}
        />
        <Column
          dataField={"transaction_end"}
          caption={"End"}
          customizeText={adjustToLocalTime}
          hidingPriority={1}
        />
        <Column dataField={"product_alias"} caption={`Product`} />
        <Column
          dataField={"transaction_entry_product_amount"}
          hidingPriority={3}
          caption={"Amount (g)"}
          dataType={"number"}
          alignment={"left"}
        >
          <Format type="fixedPoint" precision={2} />
        </Column>
        <Column
          dataField={"transaction_waste"}
          hidingPriority={3}
          caption={"Waste (g)"}
          dataType={"number"}
          alignment={"left"}
        >
          <Format type="fixedPoint" precision={2} />
        </Column>
        <Column
          dataField={"product_cost"}
          dataType={"currency"}
          customizeText={addDollarSign}
        >
          <Format type="fixedPoint" precision={2} />
        </Column>
        <Export enabled={true} allowExportSelectedData={false} />
        <Summary>
          <TotalItem
            column={"product_cost"}
            summaryType={"sum"}
            alignment={"left"}
          >
            <Format type="fixedPoint" precision={2} />
          </TotalItem>
        </Summary>
      </DataGrid>
      {/* </Suspense> */}
    </React.Fragment>
  );
}
