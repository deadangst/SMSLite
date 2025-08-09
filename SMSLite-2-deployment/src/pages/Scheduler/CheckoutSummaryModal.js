import React, { useEffect, useMemo, useState, useRef } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  ListItem,
  ListItemText,
  TextField,
  Select,
  MenuItem,
  IconButton,
  Stack,
  Autocomplete,
  Icon,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { baseAxios } from "../../utils/config";
import { useReactToPrint } from "react-to-print";
import { useNavigate } from "react-router-dom";

const paymentMethods = [
  { value: 0, label: "Cash" },
  { value: 1, label: "Credit/Debit Card" },
  { value: 2, label: "Deposit" },
];

const CheckoutSummaryModal = ({ open, onClose, onConfirm, appointment }) => {
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [showPaymentFields, setShowPaymentFields] = useState(false);
  const [isEditingCheckout, setIsEditingCheckout] = useState(false);
  const [filteredServicesOptions, setFilteredServicesOptions] = useState([]);
  const [tipAmount, setTipAmount] = useState("");
  const [currentTipAmount, setCurrentTipAmount] = useState("");
  const [selectedServices, setSelectedServices] = useState(
    appointment.uniqueServices || []
  );
  const [savedSelectedServices, setSavedSelectedServices] = useState(
    appointment.uniqueServices || []
  );
  const [availableServices, setAvailableServices] = useState([]);
  const receiptRef = useRef(null);

  const totalAmount = useMemo(() => {
    if (!appointment || !appointment.uniqueServices) return 0;
    let preTotalAmount = savedSelectedServices.reduce((total, service) => {
      return total + Number(service.servicePrice);
    }, 0.0);
    return preTotalAmount + Number(tipAmount.replace(/[^0-9.]/g, ""));
    //return preTotalAmount + Number(tipAmount);
  }, [appointment, tipAmount, savedSelectedServices]);

  const handleCheckoutEdit = () => {
    setIsEditingCheckout(true);
  };

  const handleEditingCheckoutSave = () => {
    setIsEditingCheckout(false);
    setTipAmount(currentTipAmount);
    setSavedSelectedServices(selectedServices);
  };

  const handlePrint = useReactToPrint({
    contentRef: receiptRef,
  });

  const handleConfirm = () => {
    if (!showPaymentFields) {
      setShowPaymentFields(true);
      return;
    }

    if (paymentMethod === "") {
      alert("Please select a payment method.");
      return;
    }

    onConfirm({
      paymentMethod,
      emailAddress,
      savedSelectedServices,
      tipAmount: Number(tipAmount.replace(/[^0-9.]/g, "")),
      totalAmount,
    });

    handlePrint();
  };

  const handleConfirmEmailOnly = () => {
    if (!paymentMethod) {
      alert("Please select a payment method method and email address to send.");
      return;
    }

    onConfirm({
      paymentMethod,
      emailAddress,
      savedSelectedServices,
      tipAmount: Number(tipAmount.replace(/[^0-9.]/g, "")),
      totalAmount,
    });
  };

  const handleCancel = () => {
    setShowPaymentFields(false);
    setPaymentMethod("");
    setEmailAddress("");
    onClose();
  };

  const loadAvailableServices = async (id) => {
    let filteredServices = [];

    const response = await baseAxios.get(`/services/getUserServices/${id}`);

    if (response?.status === 200) {
      filteredServices = response.data;
    }

    setAvailableServices(filteredServices);
    setFilteredServicesOptions(
      filteredServices?.length < 1
        ? [{ title: "Add new service", service_id: -1 }]
        : filteredServices.filter((x) =>
            appointment.uniqueServices.every(
              (y) => y.service_id !== x.service_id
            )
          )
    );
  };

  useEffect(() => {
    loadAvailableServices(appointment?.user_id);
  }, [appointment?.user_id]);

  const handleServicesChange = (value) => {
    setSelectedServices((prev) => [...prev, value]);
    setFilteredServicesOptions((prev) =>
      prev.filter((x) => x.service_id !== value.service_id)
    );
  };

  const addNewServiceToStylist = () => {
    navigate({
      pathname: "/add-service-to-Stylist",
      search: `?param=${appointment.user_id}`,
    });
  };

  const handleTipChange = (event) => {
    const value = event.target.value.replace(/[^0-9.]/g, "");

    // Allow only one decimal point
    const decimalCount = (value.match(/\./g) || []).length;
    if (decimalCount > 1) return;

    // Allow only two decimal places
    const parts = value.split(".");
    if (parts[1] && parts[1].length > 2) return;

    // Format with dollar sign
    const formattedValue = value ? `$${value}` : "";
    setCurrentTipAmount(formattedValue);
  };

  const handleRemoveService = (serviceId) => {
    setFilteredServicesOptions((prev) => [
      ...prev,
      availableServices.find((x) => x.service_id === serviceId),
    ]);
    setSelectedServices((prev) =>
      prev.filter((x) => x.service_id !== serviceId)
    );
  };

  const cancelEditingCheckout = () => {
    setIsEditingCheckout(false);
    setCurrentTipAmount(tipAmount);
    setSelectedServices(savedSelectedServices);
    setFilteredServicesOptions(
      availableServices?.length < 1
        ? [{ title: "Add new service", service_id: -1 }]
        : availableServices.filter((x) =>
            savedSelectedServices.every((y) => y.service_id !== x.service_id)
          )
    );
  };

  const handleServicePriceChange = (value, serviceId) => {
    const numericValue = Number(value.replace(/[^0-9.]/g, "")).toFixed(2);
    const updatedServices = selectedServices.map((service) => {
      if (service.service_id === serviceId) {
        return { ...service, servicePrice: numericValue };
      }
      return service;
    });
    setSelectedServices(updatedServices);
  };

  return (
    <Dialog open={open} onClose={handleCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" fontWeight={"bold"}>
            Appointment Summary
          </Typography>
          <IconButton onClick={handleCancel}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent>
        {!showPaymentFields ? (
          <>
            <Box mb={1}>
              <Typography>
                Client: {appointment?.client?.client_name}
              </Typography>
              <Typography>Stylist: {appointment?.user_name}</Typography>
            </Box>
            <Stack mb={2}>
              <Typography>Services:</Typography>

              {isEditingCheckout ? (
                <Stack spacing={1}>
                  {selectedServices?.map((service, index) => (
                    <Stack
                      key={service.service_id}
                      className="service-item"
                      sx={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderTop: index === 0 ? "" : "1px dashed #ccc",
                      }}
                    >
                      <Stack sx={{ flexDirection: "row" }}>
                        <IconButton
                          onClick={() =>
                            handleRemoveService(service.service_id)
                          }
                          sx={{
                            height: 24,
                            color: "red",
                            ":hover": { backgroundColor: "#ff000011" },
                          }}
                        >
                          -
                        </IconButton>
                        <Typography>{service.service_name}</Typography>
                      </Stack>

                      <TextField
                        size="small"
                        value={service.servicePrice || ""}
                        onChange={(e) =>
                          handleServicePriceChange(
                            e.currentTarget?.value,
                            service.service_id
                          )
                        }
                        placeholder="$0.00"
                        inputProps={{
                          inputMode: "decimal",
                          pattern: "[0-9]*",
                        }}
                      />
                      {/* <Typography variant="body2">
                        ${service.servicePrice || 0}
                      </Typography> */}
                    </Stack>
                  ))}
                  {
                    <Autocomplete
                      multiple={false}
                      options={filteredServicesOptions}
                      size="small"
                      value={selectedServices}
                      filterSelectedOptions
                      defaultValue={appointment?.uniqueServices}
                      getOptionLabel={(option) =>
                        option.title || option.service_name || ""
                      }
                      isOptionEqualToValue={(option, value) =>
                        option.service_id === value.service_id
                      }
                      renderOption={(props, data) => {
                        return (
                          <ListItem {...props}>
                            {data.service_id === -1 ? (
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  gap: "8px",
                                }}
                              >
                                <ListItemText
                                  primary="No Services Found"
                                  secondary="Would you like to add a new service?"
                                />
                                <Button
                                  variant="contained"
                                  color="primary"
                                  onClick={addNewServiceToStylist}
                                >
                                  Add Service
                                </Button>
                              </Box>
                            ) : (
                              data.service_name
                            )}
                          </ListItem>
                        );
                      }}
                      onChange={(e, value) => handleServicesChange(value)}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          placeholder="Select More Services"
                        />
                      )}
                    />
                  }
                  <Stack
                    sx={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <Typography>Tip: </Typography>
                    <TextField
                      size="small"
                      value={currentTipAmount}
                      onChange={handleTipChange}
                      placeholder="$0.00"
                      inputProps={{
                        inputMode: "decimal",
                        pattern: "[0-9]*",
                      }}
                    />
                  </Stack>
                </Stack>
              ) : (
                <Stack spacing={0.5}>
                  {savedSelectedServices?.map((service, index) => (
                    <Stack
                      key={service.service_id}
                      className="service-item"
                      sx={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderTop: index === 0 ? "" : "1px dashed #ccc",
                      }}
                    >
                      <Typography>{service.service_name}</Typography>
                      <Typography variant="body2">
                        ${service.servicePrice || 0}
                      </Typography>
                    </Stack>
                  ))}

                  {Number(tipAmount.replace(/[^0-9.]/g, "")) > 0 && (
                    <Stack
                      sx={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderTop: "1px dashed #ccc",
                      }}
                    >
                      <Typography>Tip:</Typography>
                      <Typography variant="body2">
                        ${tipAmount.replace(/[^0-9.]/g, "")}
                      </Typography>
                    </Stack>
                  )}

                  <Stack
                    sx={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      borderTop: "1px dashed black",
                    }}
                  >
                    <Typography>Total amount:</Typography>
                    <Typography variant="body2">
                      ${totalAmount?.toFixed(2) || 0}
                    </Typography>
                  </Stack>
                </Stack>
              )}
            </Stack>
          </>
        ) : (
          <Box mt={2}>
            <Typography variant="h6" gutterBottom>
              Payment Details
            </Typography>
            <Box mb={2}>
              <Typography variant="subtitle1">Total: ${totalAmount}</Typography>
            </Box>
            <Box mb={2}>
              <Select
                fullWidth
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                displayEmpty
              >
                <MenuItem value="" disabled>
                  Select method of payment
                </MenuItem>
                {paymentMethods.map((method) => (
                  <MenuItem key={method.value} value={method.value}>
                    {method.label}
                  </MenuItem>
                ))}
              </Select>
            </Box>
            <TextField
              fullWidth
              label="Email Address"
              value={emailAddress}
              onChange={(e) => setEmailAddress(e.target.value)}
              margin="normal"
            />
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        {!showPaymentFields ? (
          <>
            {isEditingCheckout ? (
              <>
                <Button onClick={cancelEditingCheckout}>Cancel</Button>
                <Button onClick={handleEditingCheckoutSave}>Save</Button>
              </>
            ) : (
              <>
                <Button onClick={handleCancel}>Cancel</Button>
                <Button onClick={handleCheckoutEdit}>Edit</Button>
                <Button
                  onClick={handleConfirm}
                  variant="contained"
                  color="primary"
                >
                  Confirm
                </Button>
              </>
            )}
          </>
        ) : (
          <>
            <Button onClick={() => setShowPaymentFields(false)}>Back</Button>
            <Button onClick={handleCancel}>Cancel</Button>
            <Button
              onClick={handleConfirmEmailOnly}
              variant="contained"
              color="primary"
            >
              Email Receipt
            </Button>
            <Button onClick={handleConfirm} variant="contained" color="primary">
              Print Receipt
            </Button>
          </>
        )}
      </DialogActions>

      {/* Hidden receipt component for printing */}
      <div style={{ display: "none" }}>
        <div ref={receiptRef}>
          <Box sx={{ p: 2, margin: "auto" }}>
            <Typography variant="h6" align="center" gutterBottom>
              *** COPY ***
            </Typography>

            <Typography align="center" variant="subtitle1" gutterBottom>
              {appointment?.salon_name}
            </Typography>

            {/* <Typography align="center" variant="body2" gutterBottom>
            4
          </Typography> */}

            <Typography align="center" variant="body2" gutterBottom>
              {appointment?.salon_address}
            </Typography>

            {/* <Typography align="center" variant="body2" gutterBottom mb={2}>
            Arlington, VA 20598
          </Typography> */}

            {/* <Typography align="center" variant="body2" gutterBottom>
            Transaction: {appointment?.transaction_id || "202504090116"}
          </Typography> */}

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mt: 2,
                mb: 1,
              }}
            >
              <Typography variant="body2">
                {new Date().toLocaleDateString()}{" "}
                {new Date().toLocaleTimeString([], {
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  borderBottom: "1px solid #000",
                  borderTop: "1px solid #000",
                }}
              >
                <Typography variant="body2">DESCRIPTION</Typography>
                <Typography variant="body2">PRICE</Typography>
              </Stack>
              <Typography variant="body2" sx={{ fontWeight: "bold", mt: 2 }}>
                {appointment.client?.client_name || ""}
              </Typography>
              {savedSelectedServices?.map((service) => (
                <Box
                  key={service.service_id}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mt: 1,
                  }}
                >
                  <Typography variant="body2">
                    {service.service_name}
                  </Typography>
                  <Typography variant="body2">
                    ${service.servicePrice || "0.00"}
                  </Typography>
                </Box>
              ))}

              {Number(tipAmount.replace(/[^0-9.]/g, "")) > 0 && (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mt: 1,
                  }}
                >
                  <Typography variant="body2">Tip Amount</Typography>
                  <Typography variant="body2">
                    ${tipAmount.replace(/[^0-9.]/g, "")}
                  </Typography>
                </Box>
              )}
            </Box>

            <Box sx={{ borderTop: "1px solid #000", pt: 1 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="body2">Total Items</Typography>
                <Typography variant="body2">
                  {savedSelectedServices.length}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="body2">Subtotal</Typography>
                <Typography variant="body2">
                  ${totalAmount?.toFixed(2) || "0.00"}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="body2">Tax</Typography>
                <Typography variant="body2">$0.00</Typography>
              </Box>
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}
              >
                <Typography variant="body2">TOTAL</Typography>
                <Typography variant="body2">
                  ${totalAmount?.toFixed(2) || "0.00"}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="body2">
                  {paymentMethods.find((x) => x.value === paymentMethod)
                    ?.label || "Visa"}
                </Typography>
                <Typography variant="body2">
                  ${totalAmount?.toFixed(2) || "0.00"}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="body2">Tendered</Typography>
                <Typography variant="body2">
                  ${totalAmount?.toFixed(2) || "0.00"}
                </Typography>
              </Box>
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
              >
                <Typography variant="body2">Change</Typography>
                <Typography variant="body2">$0.00</Typography>
              </Box>
            </Box>

            <Box
              sx={{
                height: "20px",
                borderBottom: "1px solid #000",
                borderTop: "1px solid #000",
              }}
            />

            <Box sx={{ mt: 2, textAlign: "center" }}>
              <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                Follow Us On Social Media!
              </Typography>
            </Box>

            <Box sx={{ mt: 2, textAlign: "start" }}>
              <Typography variant="body2">
                Facebook: https://www.facebook.com/pg/jondavidsalonva/posts/
              </Typography>
            </Box>
          </Box>
        </div>
      </div>
    </Dialog>
  );
};

export default CheckoutSummaryModal;
