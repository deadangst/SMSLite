import React, { useEffect, useMemo, useState } from "react";
import "devextreme/dist/css/dx.common.css";
import "devextreme/dist/css/dx.light.css";

import { useNavigate } from "react-router-dom";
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
import Button from "@mui/material/Button";
import notify from "devextreme/ui/notify";

function addDollarSign(amount) {
  if (amount == "undefined" || amount == undefined || amount < 0.01) {
    amount = 0.0;
  }
  return `$${amount}`;
}

export default function ManageProducts() {
  const navigate = useNavigate();

  const [isMissingInfo, setIsMissingInfo] = useState(false);
  const [count, setCount] = useState(0);

  const dataSource = useMemo(
    () =>
      new CustomStore({
        load: function () {
          return new Promise((resolve, reject) =>
            baseAxios
              .get("/products")
              .then((result) => {
                if (!result.data) resolve([]);
                resolve(
                  result.data.data.map((x) => ({
                    ...x,
                    price: addDollarSign(x.price),
                    msrp: addDollarSign(x.msrp),
                    ozWeight: Number(x.weight).toFixed(2),
                  }))
                );
              })
              .catch((error) => {
                if (error.status === 403) {
                  notify("Not allowed to see this data", "error", 3000);
                  reject("Not allowed to see this data");
                } else {
                  notify("Error loading data", "error", 3000);
                  reject("Error loading data");
                }
              })
          );
        },
        key: ["product_id"],
      }),
    []
  );

  const dataSourceMissingInfo = useMemo(
    () =>
      new CustomStore({
        load: function () {
          return new Promise((resolve, reject) =>
            baseAxios
              .get("/products/missingInfo")
              .then((result) => {
                setCount(result.data?.data?.length);
                if (!result.data) return [];
                resolve(
                  result.data.data.map((x) => ({
                    ...x,
                    price: addDollarSign(x.price),
                    msrp: addDollarSign(x.msrp),
                    ozWeight: Number(x.weight).toFixed(2),
                  }))
                );
              })
              .catch((error) => {
                if (error.status === 403) {
                  notify("Not allowed to see this data", "error", 3000);
                  reject("Not allowed to see this data");
                } else {
                  notify("Error loading data", "error", 3000);
                  reject("Error loading data");
                }
              })
          );
        },
        key: ["product_id"],
      }),
    []
  );

  useEffect(() => {
    dataSourceMissingInfo.load();
  }, []);

  const handleRowClick = (e) => {
    const productId = e.data.product_id;

    navigate({
      pathname: "/product",
      search: `?productId=${productId}`,
    });
  };

  const handleAddNewProduct = () => {
    navigate("/product");
  };

  const onToolbarPreparing = (e) => {
    e.toolbarOptions.items.unshift({
      // 'before' positions the button before other toolbar items (to the left)
      // 'after' would place it after other items (to the right)
      location: "after",
      widget: "dxButton",
      options: {
        icon: "add",
        text: "Add New Product",
        onClick: handleAddNewProduct,
      },
    });
  };

  return (
    <React.Fragment>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <h2 className={"content-block"}>
          {isMissingInfo ? "Products with Missing Info" : "Products"}
        </h2>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
          }}
        >
          <Button onClick={() => setIsMissingInfo((prev) => !prev)}>
            {isMissingInfo ? "All Products" : "Products Missing Info"}
          </Button>
          {!isMissingInfo && (
            <div
              style={{
                backgroundColor: "red",
                borderRadius: "15px",
                height: "20px",
                width: "auto",
                padding: "0px 8px",
                alignContent: "center",
                textAlign: "center",
                color: "white",
                marginTop: "12px",
                marginRight: "12px",
              }}
            >
              {count}
            </div>
          )}
        </div>
      </div>
      {isMissingInfo ? (
        <DataGrid
          dataSource={dataSourceMissingInfo}
          onDataErrorOccurred={(data) => {
            data.component.option(
              "noDataText",
              "Failed to load data. Please try again."
            );
          }}
          onToolbarPreparing={onToolbarPreparing}
          className={"dx-card wide-card"}
          showBorders={true}
          onRowClick={handleRowClick}
          defaultFocusedRowIndex={0}
          columnAutoWidth={true}
          columnHidingEnabled={true}
          allowColumnResizing={true}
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
          <Column
            dataField="manufacturer"
            caption="Manufacturer"
            allowSearch={false}
          />
          <Column dataField="name" caption="Name" allowSearch={true} />
          <Column dataField="brand" caption="Brand" allowSearch={true} />
          <Column dataField="category" caption="Category" allowSearch={true} />
          <Column dataField="barcode" caption="Barcode" allowSearch={true} />
          <Column dataField="ozWeight" caption="Oz. Size" allowSearch={true} />
          <Column dataField="price" caption="Salon Cost" allowSearch={false} />
          <Column dataField="msrp" caption="MSRP" allowSearch={false} />
          <Column
            dataField="isRetail"
            caption="Is Retail"
            allowSearch={false}
            alignment="left"
            cellRender={(data) => (
              <span
                style={{
                  fontSize: "16px",
                  fontWeight: "bold",
                  textAlign: "left",
                  display: "block",
                  marginLeft: "20px",
                }}
              >
                {data.value ? "✓" : "✗"}
              </span>
            )}
          />
        </DataGrid>
      ) : (
        <DataGrid
          dataSource={dataSource}
          onDataErrorOccurred={(data) => {
            data.component.option(
              "noDataText",
              "Failed to load data. Please try again."
            );
          }}
          onToolbarPreparing={onToolbarPreparing}
          className={"dx-card wide-card"}
          showBorders={true}
          onRowClick={handleRowClick}
          defaultFocusedRowIndex={0}
          columnAutoWidth={true}
          columnHidingEnabled={true}
          allowColumnResizing={true}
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
          <Column
            dataField="manufacturer"
            caption="Manufacturer"
            allowSearch={false}
          />
          <Column dataField="name" caption="Name" allowSearch={true} />
          <Column dataField="brand" caption="Brand" allowSearch={true} />
          <Column dataField="category" caption="Category" allowSearch={true} />
          <Column dataField="barcode" caption="Barcode" allowSearch={true} />
          <Column dataField="ozWeight" caption="Oz. Size" allowSearch={true} />
          <Column dataField="price" caption="Salon Cost" allowSearch={false} />
          <Column dataField="msrp" caption="MSRP" allowSearch={false} />
          <Column
            dataField="isRetail"
            caption="Is Retail"
            allowSearch={false}
            alignment="left"
            cellRender={(data) => (
              <span
                style={{
                  fontSize: "16px",
                  fontWeight: "bold",
                  textAlign: "left",
                  display: "block",
                  marginLeft: "20px",
                }}
              >
                {data.value ? "✓" : "✗"}
              </span>
            )}
          />
        </DataGrid>
      )}
    </React.Fragment>
  );
}
