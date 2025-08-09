import React, { useCallback, useRef, useState, useMemo } from "react";
import DataGrid, {
  Column,
  Pager,
  Paging,
  FilterRow,
  HeaderFilter,
  Scrolling,
} from "devextreme-react/data-grid";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Box,
  Chip,
  Divider,
  Tooltip,
} from "@mui/material";
import {
  Close as CloseIcon,
  History as HistoryIcon,
} from "@mui/icons-material";
import Popup from "devextreme-react/popup";
import Button from "devextreme-react/button";
import CustomStore from "devextreme/data/custom_store";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/auth";
import { baseAxios } from "../../utils/config";
import notify from "devextreme/ui/notify";

export default function ManageClients() {
  const navigate = useNavigate();
  const dataRef = useRef(null);
  const { user } = useAuth();
  const [isConfirmationPopupVisible, setIsConfirmationPopupVisible] =
    useState(false);
  const [clientFirstName, setClientFirstName] = useState([]);
  const [clientLastName, setClientLastName] = useState([]);
  const [clientID, setClientID] = useState([]);
  const [pastAppointments, setPastAppointments] = useState([]);
  const [loadingPastAppointments, setLoadingPastAppointments] = useState(false);

  let userCredentials = {
    Barcode: user.barcode,
    Role: user.role,
    Organization: user.org,
    Location: user.location_id,
  };

  const api = "gateway/ctfdkk8xi0"; // Uses Development API
  const dataSource = useMemo(
    () =>
      new CustomStore({
        load: function () {
          return new Promise((resolve, reject) =>
            baseAxios
              .post(api, userCredentials)
              .then((result) => {
                if (!result?.data?.Items) resolve([]);
                resolve(result.data.Items);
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
        key: "client_id",
      }),
    []
  );

  const handleRowClick = (e) => {
    const formClientFirstName = e.data.client_first_name;
    const formClientLastName = e.data.client_last_name;
    const formClientID = e.data.client_id;
    setClientFirstName(formClientFirstName);
    setClientLastName(formClientLastName);
    setClientID(formClientID);
    setIsConfirmationPopupVisible(true);
  };

  const handleCancel = () => {
    setIsConfirmationPopupVisible(false);
  };

  const handleConfirm = async () => {
    navigate({
      pathname: "/edit-client-form",
      search: `?clientId=${clientID}`, // Add the query parameter
    });
    setIsConfirmationPopupVisible(false);
  };

  const handleLoadPastAppointments = async (clientId) => {
    setLoadingPastAppointments(true);
    try {
      const res = await baseAxios.get(
        `/scheduler/pastAppointments/${clientId}`
      );

      if (res.status === 200) {
        setPastAppointments(res.data);
      }
    } catch (error) {
      notify("Error fetching past appointments for the client", "Error", 3000);
    } finally {
      setLoadingPastAppointments(false);
    }
  };

  const getClientStats = useMemo(() => {
    const totalSpent = pastAppointments.reduce((sum, apt) => {
      // Since price is missing from API, we'll set it to 0 for now
      return sum + Number(apt.totalAmount || 0);
    }, 0);
    return {
      appointmentCount: pastAppointments.length,
      totalSpent: totalSpent,
    };
  }, [pastAppointments]);

  const [open, setOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);

  const handleOpenModal = (client) => {
    console.log("Selected client:", client);
    handleLoadPastAppointments(client.client_id);
    setSelectedClient(client);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setSelectedClient(null);
    setPastAppointments([]);
    setLoadingPastAppointments(false);
  };

  return (
    <React.Fragment>
      <h2 className={"content-block"}>Edit Clients</h2>

      <Popup
        visible={isConfirmationPopupVisible}
        onHiding={handleCancel}
        dragEnabled={true}
        closeOnOutsideClick={true}
        showTitle={true}
        title="Edit Client"
        showCloseButton={true}
        width={"30%"} // Adjust width as needed
        height={"30%"} // Adjust height as needed
      >
        <p>
          Are you sure you want to edit{" "}
          <strong>
            {clientFirstName} {clientLastName}
          </strong>
          ?
        </p>
        <div style={{ textAlign: "right", marginTop: "20px" }}>
          <Button
            text="Cancel"
            onClick={handleCancel}
            style={{ marginRight: "10px" }}
          />
          <Button text="Confirm" type="default" onClick={handleConfirm} />
        </div>
      </Popup>
      {/* <Button text={"Add New Client"} onClick={onCreateClient} /> */}
      <DataGrid
        ref={dataRef}
        dataSource={dataSource}
        className={"dx-card wide-card"}
        showBorders={true}
        onRowClick={handleRowClick}
        focusedRowEnabled={true}
        defaultFocusedRowIndex={0}
        columnAutoWidth={true}
        columnHidingEnabled={true}
        allowColumnResizing={true}
      >
        <Paging defaultPageSize={10} />
        <Pager showPageSizeSelector={true} showInfo={true} />
        <FilterRow visible={true} />
        <HeaderFilter visible={true} />
        <Scrolling mode={"standard"} />
        <Column
          dataField={""}
          caption={""}
          visible={true}
          width={50}
          allowResizing={false}
          cellRender={(cellData) => (
            <Tooltip title="Show client history" arrow placement="top">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenModal(cellData.data);
                }}
                sx={{ color: "primary.main" }}
              >
                <HistoryIcon />
              </IconButton>
            </Tooltip>
          )}
        />
        <Column
          dataField={"client_first_name"}
          caption={"First Name"}
          hidingPriority={9}
        />

        <Column
          dataField={"client_last_name"}
          caption={"Last Name"}
          hidingPriority={10}
        />

        <Column
          dataField={"client_mobile_phone_number"}
          caption={"Phone #"}
          hidingPriority={7}
        />

        <Column dataField={"client_email"} caption={"Email"} />
      </DataGrid>
      <Dialog
        open={open}
        onClose={handleCloseModal}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 2 },
        }}
      >
        <DialogTitle sx={{ m: 0, p: 2, pb: 1 }}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="flex-start"
          >
            <Box>
              <Typography variant="h6" component="div">
                Appointment History - {selectedClient?.client_first_name}{" "}
                {selectedClient?.client_last_name}
              </Typography>
              {selectedClient?.client_mobile_phone_number &&
                selectedClient?.client_email && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1 }}
                  >
                    {selectedClient?.client_mobile_phone_number} •{" "}
                    {selectedClient?.client_email}
                  </Typography>
                )}
              {selectedClient && (
                <Chip
                  label={`${getClientStats.appointmentCount} appointments • Total spent: $${getClientStats.totalSpent}`}
                  variant="outlined"
                  color="primary"
                  size="small"
                />
              )}
            </Box>
            <IconButton
              aria-label="close"
              onClick={handleCloseModal}
              sx={{ color: "grey.500" }}
            >
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <Divider />

        <DialogContent sx={{ p: 0 }}>
          <Box sx={{ maxHeight: "400px", overflow: "auto" }}>
            {loadingPastAppointments ? (
              <Box sx={{ p: 3, textAlign: "center" }}>
                <Typography variant="body1" color="text.secondary">
                  Loading appointment history...
                </Typography>
              </Box>
            ) : pastAppointments && pastAppointments.length > 0 ? (
              pastAppointments.map((appointment, index) => (
                <Box
                  key={appointment.appointmentId}
                  sx={{
                    p: 2,
                    borderBottom:
                      index < pastAppointments.length - 1
                        ? "1px solid #eee"
                        : "none",
                    backgroundColor: index % 2 === 0 ? "#fafafa" : "white",
                    "&:hover": { backgroundColor: "#f5f5f5" },
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{ fontFamily: "monospace", fontSize: "14px" }}
                  >
                    <Box
                      component="span"
                      sx={{ fontWeight: 600, color: "#333" }}
                    >
                      {new Date(appointment.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </Box>
                    <Box component="span" sx={{ mx: 1, color: "#666" }}>
                      •
                    </Box>
                    <Box component="span" sx={{ color: "#333" }}>
                      {appointment.services
                        ?.map((service) => service.serviceName)
                        .join(", ") || "No services"}
                    </Box>
                    <Box component="span" sx={{ mx: 1, color: "#666" }}>
                      •
                    </Box>
                    <Box component="span" sx={{ color: "#666" }}>
                      {appointment.stylistName} {appointment.stylistLastName}
                    </Box>
                    <Box component="span" sx={{ mx: 1, color: "#666" }}>
                      •
                    </Box>
                    <Box component="span" sx={{ color: "#666" }}>
                      Status:{" "}
                      {appointment.appointmentStatus === 2
                        ? "Completed"
                        : appointment.appointmentStatus === 1
                        ? "In Progress"
                        : appointment.appointmentStatus === 3
                        ? "Cancelled"
                        : "Scheduled"}
                    </Box>
                    <Box component="span" sx={{ mx: 1, color: "#666" }}>
                      •
                    </Box>
                    <Box
                      component="span"
                      sx={{ fontWeight: 600, color: "#2e7d32" }}
                    >
                      {appointment.totalAmount}
                    </Box>
                  </Typography>
                </Box>
              ))
            ) : (
              <Box sx={{ p: 3, textAlign: "center" }}>
                <Typography variant="body1" color="text.secondary">
                  No appointment history found for this client.
                </Typography>
              </Box>
            )}
          </Box>
        </DialogContent>
      </Dialog>
    </React.Fragment>
  );
}
