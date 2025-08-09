import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Select,
  MenuItem,
  IconButton,
  Box,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export const ScheduleCancellationReason = {
  Other: 0,
  ClientRequested: 1,
  DoubleBooking: 2,
  Emergency: 3,
  StylistUnavailable: 4,
};
export const ScheduleCancellationReasonMap = {
  0: "Other",
  1: "Client Requested",
  2: "Double Booking",
  3: "Emergency",
  4: "Stylist Unavailable",
};

const CancelModal = ({ open, onClose, onConfirm }) => {
  const [reason, setReason] = useState("");

  const handleConfirm = () => {
    onConfirm({ reason });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography sx={{ fontSize: "24px" }}>
            Select a reason for cancellation
          </Typography>
          <IconButton
            edge="end"
            color="inherit"
            onClick={onClose}
            aria-label="close"
          >
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Select
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          fullWidth
          displayEmpty
        >
          <MenuItem value="" disabled>
            Select a reason
          </MenuItem>
          {Object.keys(ScheduleCancellationReasonMap).map((item) => (
            <MenuItem key={item} value={item}>
              {ScheduleCancellationReasonMap[item]}
            </MenuItem>
          ))}
        </Select>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={handleConfirm}
          color="primary"
          variant="contained"
          disabled={!reason}
        >
          Cancel Appointment
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CancelModal;
