import React, { useState, useRef, useCallback, useEffect } from "react";
import { Link, useNavigate, useLocation, useParams } from "react-router-dom";
import Form, {
  Item,
  Label,
  ButtonItem,
  ButtonOptions,
  RequiredRule,
  EmailRule,
  SimpleItem,
  CustomRule,
} from "devextreme-react/form";
import notify from "devextreme/ui/notify";
import LoadIndicator from "devextreme-react/load-indicator";
import { createAccount, editAccount, disableAccount } from "../../api/auth";
import "./create-account-form.scss";
import { SingleCard } from "../../layouts";
import { useAuth } from "../../contexts/auth";
import { baseAxios } from "../../utils/config";

import JsBarcode from "jsbarcode";
import Button from "devextreme-react/button";
import Popup, { ToolbarItem } from "devextreme-react/popup";
import { ROLE_SYSTEM_ADMIN } from "../../utils/constants";

export default function CreateAccountForm(props) {
  const { user: userAuth } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { id: userId } = useParams();

  const [loading, setLoading] = useState(userId ? true : false);
  const formData = useRef({ generate_barcode: false });
  const [formRenderKey, setFormRenderKey] = useState(0);
  const [locations, setLocations] = useState([]);
  const [generateBarcode, setGenerateBarcode] = useState(false);

  const searchParams = new URLSearchParams(location.search);
  const stylistRole = searchParams.get("role");

  const barcodeNodeRef = useRef(null);
  const barcodeRef = useCallback((node) => {
    if (node !== null) {
      barcodeNodeRef.current = node;
      regenerateBarcode();
    }
  }, []);

  useEffect(() => {
    async function getLocations() {
      try {
        const res = await baseAxios.get("/organization/-/locations");
        setLocations(res.data.locations);
      } catch (error) {
        console.error("Error fetching locations:", error);
      }
    }
    getLocations();
  }, []);

  useEffect(() => {
    const fetchUserById = async () => {
      try {
        if (!locations || locations.length === 0) {
          return;
        }

        const response = await baseAxios.get(`/users/${userId}`);
        const user = response.data.user;

        if (user) {
          const generateBarcode = !!user.user_barcode;

          // Process roles for TagBox - extract IDs from role objects
          if (user.roles && Array.isArray(user.roles)) {
            user.roles = user.roles
              .filter(
                (role) => role && role.id !== null && role.id !== undefined
              )
              .map((role) => role.id);
          } else {
            user.roles = [];
          }

          // Ensure location_id is an array for TagBox
          if (user.location_id && !Array.isArray(user.location_id)) {
            user.location_id = [user.location_id];
          }

          formData.current = {
            ...formData.current,
            ...user,
            generate_barcode: generateBarcode,
          };

          setGenerateBarcode(generateBarcode);
          setFormRenderKey((prevKey) => prevKey + 1);
        }
      } catch (error) {
        notify("Error loading user data", "error", 3000);
        console.error("Failed to fetch service details", error);
      } finally {
        setLoading(false);
      }
    };
    if (userId && locations.length > 0) {
      fetchUserById();
    }
  }, [userId, locations]);

  function newBarcode() {
    return Array.from({ length: 12 }, () =>
      Math.floor(Math.random() * 10)
    ).join("");
  }

  function drawBarcode(container, randomCode) {
    if (!randomCode) {
      return;
    }

    container.innerHTML = "";

    const canvas = document.createElement("canvas");
    JsBarcode(canvas, randomCode);

    const img = document.createElement("img");
    img.className = "";
    img.src = canvas.toDataURL();
    container.appendChild(img);

    const link = document.createElement("a");
    link.className =
      "dx-widget dx-button dx-button-mode-contained dx-button-default";
    link.style = "text-decoration: none; margin: auto 0; display: block;";
    link.role = "button";
    link.download = "barcode.png";
    link.href = canvas.toDataURL();
    link.innerHTML = '<div class="dx-button-content">Download barcode</div>';
    container.appendChild(link);
  }

  function regenerateBarcode(clean = false) {
    if (!barcodeNodeRef.current) {
      return;
    }

    if (!clean && !formData.current.user_barcode) {
      return;
    }
    if (clean) {
      formData.current.user_barcode = newBarcode();
    }
    drawBarcode(barcodeNodeRef.current, formData.current.user_barcode);
  }

  useEffect(() => {
    if (generateBarcode) {
      if (!formData.current.user_barcode) {
        formData.current.user_barcode = newBarcode();
      }
      regenerateBarcode();
    } else {
      formData.current.user_barcode = null;
      if (barcodeNodeRef.current) barcodeNodeRef.current.innerHTML = "";
    }
  }, [generateBarcode, formRenderKey]);

  let roles;
  if (userAuth.userRoles.includes(ROLE_SYSTEM_ADMIN)) {
    roles = [
      { id: 1, name: "stylist" },
      { id: 2, name: "salon admin" },
      { id: 3, name: "front desk" },
      { id: 4, name: "system admin" },
    ];
  } else if (stylistRole) {
    roles = [{ id: 1, name: "stylist" }];
  } else {
    roles = [
      { id: 1, name: "stylist" },
      { id: 2, name: "salon admin" },
      { id: 3, name: "front desk" },
    ];
  }

  const firstNameEditorOptions = {
    stylingMode: "filled",
  };
  const lastNameEditorOptions = {
    stylingMode: "filled",
  };
  const emailEditorOptions = {
    stylingMode: "filled",
    mode: "email",
  };
  const phoneEditorOptions = {
    stylingMode: "filled",
    mask: "+1 (000) 000-0000",
  };
  const roleEditorOptions = {
    items: roles,
    searchEnabled: false,
    valueExpr: "id",
    displayExpr: "name",
    multiple: true,
    showSelectionControls: true,
    closeOnSelect: false,
  };
  const locationEditorOptions = {
    dataSource: locations,
    searchEnabled: false,
    valueExpr: "location_id",
    displayExpr: "location_name",
    // TEMPORARY: Allow multiple but limit to 1 selection
    multiple: true,
    maxDisplayedTags: 1,
    // TEMPORARY: Allow multiple but limit to 1 selection
    showSelectionControls: false, // Remove select all option
    // TEMPORARY: Allow multiple but limit to 1 selection
    selectAllText: "", // Remove select all text
    closeOnSelect: true, // TEMPORARY: Close immediately after selection, return to false when on multiple
    //TEMPORARY: Remove this when on multiple
    onValueChanged: function (e) {
      // Limit to only 1 selection using a more stable approach
      if (e.value && Array.isArray(e.value) && e.value.length > 1) {
        // Use requestAnimationFrame to avoid interfering with closing animation
        requestAnimationFrame(() => {
          if (e.component && e.component.option) {
            const lastItem = e.value[e.value.length - 1];
            e.component.option("value", [lastItem]);
          }
        });
      }
    },
  };

  const onSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      const {
        user_first_name,
        user_last_name,
        user_email,
        user_phone,
        location_id,
        roles,
        user_barcode,
        user_status,
      } = formData.current;

      // Validate that roles are selected
      if (!roles || !Array.isArray(roles) || roles.length === 0) {
        notify("User must be assigned at least one role", "error", 5000);
        return;
      }

      // Validate that location is selected
      if (
        !location_id ||
        !Array.isArray(location_id) ||
        location_id.length === 0
      ) {
        notify("User must be assigned a location", "error", 5000);
        return;
      }

      setLoading(true);

      let result;
      if (userId) {
        result = await editAccount(
          userId,
          user_first_name,
          user_last_name,
          user_email,
          user_phone,
          roles,
          `${location_id[0]}`,
          location_id,
          user_barcode,
          user_status
        );
      } else {
        const organization = userAuth.org;
        result = await createAccount(
          user_first_name,
          user_last_name,
          user_email,
          user_phone,
          roles,
          `${location_id[0]}`,
          location_id,
          user_barcode
        );
      }
      setLoading(false);

      if (result.isOk) {
        navigate("/manage-users");
        notify(result.message, "success", 3000);
      } else {
        notify(result.message, "error", 5000);
      }
    },
    [navigate]
  );

  const [isConfirmationPopupVisible, setIsConfirmationPopupVisible] =
    useState(false);

  const handleCancel = () => {
    setIsConfirmationPopupVisible(false);
    setFormRenderKey((prevKey) => prevKey + 1);
  };

  const handleConfirm = async () => {
    const {
      user_first_name,
      user_last_name,
      user_email,
      user_phone,
      location_id,
      roles,
      user_barcode,
      user_status,
    } = formData.current;

    setLoading(true);
    await editAccount(
      userId,
      user_first_name,
      user_last_name,
      user_email,
      user_phone,
      roles,
      `${location_id[0]}`,
      location_id,
      user_barcode,
      "INACTIVE"
    );
    setLoading(false);

    navigate("/manage-users");
  };

  return (
    <>
      <Popup
        visible={isConfirmationPopupVisible}
        onHiding={handleCancel}
        dragEnabled={true}
        hideOnOutsideClick={true}
        showTitle={true}
        title="Deactivate Account"
        showCloseButton={true}
        width={300}
        height={200}
      >
        <p>Are you sure you want to deactivate this user?</p>
        <ToolbarItem
          widget="dxButton"
          toolbar="bottom"
          location="center"
          options={{
            text: "Cancel",
            type: "default",
            stylingMode: "contained",
            onClick: () => handleCancel(),
          }}
        />
        <ToolbarItem
          widget="dxButton"
          toolbar="bottom"
          location="center"
          options={{
            text: "Confirm",
            type: "default",
            stylingMode: "contained",
            onClick: () => handleConfirm(),
          }}
        />
      </Popup>
      <SingleCard title="Add New User">
        <form className={"create-account-form"} onSubmit={onSubmit}>
          <Form
            key={formRenderKey}
            formData={formData.current}
            disabled={loading}
          >
            <Item
              dataField={"user_first_name"}
              editorType={"dxTextBox"}
              editorOptions={firstNameEditorOptions}
            >
              <RequiredRule message="First name is required" />
            </Item>

            <Item
              dataField={"user_last_name"}
              editorType={"dxTextBox"}
              editorOptions={lastNameEditorOptions}
            >
              <RequiredRule message="Last name is required" />
            </Item>
            <Item
              dataField={"user_email"}
              editorType={"dxTextBox"}
              editorOptions={emailEditorOptions}
              disabled={userId ? true : false}
            >
              <RequiredRule message="Email is required" />
              <EmailRule message="Email is invalid" />
            </Item>
            <Item
              dataField={"user_phone"}
              editorType={"dxTextBox"}
              editorOptions={phoneEditorOptions}
            ></Item>
            <Item
              dataField={"location_id"}
              editorType={"dxTagBox"}
              editorOptions={locationEditorOptions}
            >
              <RequiredRule message={"User must be assigned a location"} />
            </Item>
            <Item
              dataField={"roles"}
              editorType={"dxTagBox"}
              editorOptions={roleEditorOptions}
            >
              <RequiredRule message={"User must be assigned a role"} />
              <CustomRule
                message={"User must be assigned at least one role"}
                validationCallback={(options) => {
                  const value = options.value;
                  return value && Array.isArray(value) && value.length > 0;
                }}
              />
            </Item>

            <Item
              dataField={"generate_barcode"}
              editorType={"dxCheckBox"}
              editorOptions={{
                text: "Generate Barcode",
                onValueChanged: function (e) {
                  setGenerateBarcode(e.value);
                },
              }}
            >
              <Label visible={false} />
            </Item>

            <SimpleItem>
              <div ref={barcodeRef} style={{ textAlign: "center" }}></div>
              {generateBarcode && (
                <div style={{ textAlign: "center", marginTop: "1rem" }}>
                  <Button onClick={() => regenerateBarcode(true)}>
                    Regenerate barcode
                  </Button>
                </div>
              )}
            </SimpleItem>

            <Item
              dataField={"user_barcode"}
              editorType={"dxTextBox"}
              editorOptions={{
                readOnly: true,
                visible: false,
              }}
            >
              <Label visible={false} />
            </Item>

            <ButtonItem>
              <ButtonOptions
                width={"100%"}
                type={"default"}
                useSubmitBehavior={true}
              >
                <span className="dx-button-text">
                  {loading ? (
                    <LoadIndicator
                      width={"24px"}
                      height={"24px"}
                      visible={true}
                    />
                  ) : userId ? (
                    "Edit Account"
                  ) : (
                    "Create a new account"
                  )}
                </span>
              </ButtonOptions>
            </ButtonItem>
            <Item>
              {userId && (
                <div style={{ textAlign: "center" }}>
                  <Button
                    type="danger"
                    onClick={() => setIsConfirmationPopupVisible(true)}
                  >
                    Deactivate Account
                  </Button>
                </div>
              )}
            </Item>
          </Form>
        </form>
      </SingleCard>
    </>
  );
}
