import React, { useMemo } from "react";
import DataGrid, {
  Column,
  Pager,
  Paging,
  FilterRow,
  HeaderFilter,
  Scrolling,
  SearchPanel,
} from "devextreme-react/data-grid";
import CustomStore from "devextreme/data/custom_store";
import { baseAxios } from "../../utils/config";
import notify from "devextreme/ui/notify";
import { useAuth } from "../../contexts/auth";

export default function ReWeightReport() {
  const { user } = useAuth();
  const dataSource = useMemo(
    () =>
      new CustomStore({
        load: function () {
          return new Promise((resolve, reject) =>
            baseAxios
              .get(`/transactions/reports/re-weight?stylistId=${user.userID}`)
              .then((result) => {
                if (!result.data) resolve([]);
                resolve(result.data.data || result.data || []);
              })
              .catch((error) => {
                notify("Error loading data", "error", 3000);
                reject("Error loading data");
              })
          );
        },
        key: ["transaction_id"],
      }),
    [user.userID]
  );

  return (
    <React.Fragment>
      <h2 className="content-block">Re-Weight Transactions Report</h2>
      <DataGrid
        dataSource={dataSource}
        className="dx-card wide-card"
        showBorders={true}
        defaultFocusedRowIndex={0}
        columnAutoWidth={true}
        columnHidingEnabled={true}
        allowColumnResizing={true}
        onDataErrorOccurred={(data) => {
          data.component.option(
            "noDataText",
            "Failed to load data. Please try again."
          );
        }}
      >
        <Paging defaultPageSize={25} />
        <Pager showPageSizeSelector={true} showInfo={true} />
        <FilterRow visible={true} />
        <SearchPanel
          visible={true}
          highlightCaseSensitive={false}
          highlightSearchText={false}
          width="500px"
        />
        <HeaderFilter visible={true} />
        <Scrolling mode="standard" />
        {/* Example columns, adjust to match API response */}
        <Column dataField="transaction_id" caption="Transaction ID" />
        <Column dataField="user_name" caption="Stylist" />
        <Column dataField="location_name" caption="Salon" />
        <Column dataField="product_name" caption="Product" />
        <Column dataField="weight_before" caption="Weight Before (g)" />
        <Column dataField="weight_after" caption="Weight After (g)" />
        <Column dataField="weight_diff" caption="Weight Diff (g)" />
        <Column dataField="date" caption="Date" dataType="date" />
      </DataGrid>
    </React.Fragment>
  );
}
