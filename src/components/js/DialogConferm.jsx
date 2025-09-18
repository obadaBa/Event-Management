import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { green, red } from "@mui/material/colors";

export default function AlertDialog({ type, returnRes, ...props }) {
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    returnRes(false);
  };
  const handleAccebt = () => {
    setOpen(false);
    returnRes(true);
  };
  return (
    <React.Fragment>
      {type === false ? (
        <button onClick={handleClickOpen} className="reject">
          Rejection
        </button>
      ) : (
        <button onClick={handleClickOpen} className="accebt">
          Acceptance
        </button>
      )}
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogContent>
          <DialogContentText
            sx={{ color: type === true ? green[400] : red[400] }}
            id="alert-dialog-description"
          >
            {type === true
              ? "Are you sure you want to accept the request?"
              : "Are you sure you want to reject the request?"}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <div className="actionContent">
            <button onClick={handleClose} className="reject">
              close
            </button>
            <button onClick={handleAccebt} className="accebt">
              save
            </button>
          </div>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
