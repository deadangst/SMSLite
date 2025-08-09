import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  FormControlLabel,
  Checkbox,
} from "@mui/material";

export const ConfirmationType = {
  CHECK_IN: "checkIn",
  CHECK_OUT: "checkOut",
  CANCEL: "cancel",
  LATE: "late",
  NO_SHOW: "noShow",
};

const getConfirmationText = (type) => {
  switch (type) {
    case ConfirmationType.CHECK_IN:
      return "Would you like to check-in this client?";
    case ConfirmationType.CHECK_OUT:
      return "Would you like to check-out this client?";
    case ConfirmationType.CANCEL:
      return "Would you like to cancel this appointment?";
    case ConfirmationType.LATE:
      return "Would you like to record this client as running late?";
    case ConfirmationType.NO_SHOW:
      return "Would you like to record a no show for this client?";
    default:
      return "";
  }
};

const ConfirmationModal = ({ onClose, onConfirm, payload }) => {
  const [markAsLate, setMarkAsLate] = useState(payload.isLate || false);

  const handleConfirm = () => {
    onConfirm({ ...payload, isLate: markAsLate });
  };

  const open = Boolean(payload);

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogContent>
        <Typography>{getConfirmationText(payload.dialogType)}</Typography>
        {payload.dialogType === ConfirmationType.CHECK_IN && (
          <FormControlLabel
            control={
              <Checkbox
                checked={markAsLate}
                onChange={(e) => setMarkAsLate(e.target.checked)}
              />
            }
            label="Mark as late"
          />
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="primary">
          No
        </Button>
        <Button onClick={handleConfirm} color="primary" variant="contained">
          Yes
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmationModal;
