import { Button, Stack, Typography } from "@mui/material";
import {
  LocationOn,
  ContentCut,
  SupervisorAccountRounded,
  EventNoteRounded,
  X,
} from "@mui/icons-material";
import { ScheduleCancellationReasonMap } from "./CancelModal";
import dayjs from "dayjs";

export const ScheduleEntryStatus = {
  Scheduled: 0,
  InProgress: 1,
  Finished: 2,
  Canceled: 3,
  NoShow: 4,
};

export const ScheduleEntryStatusMap = {
  0: "Scheduled",
  1: "In Progress",
  2: "Finished",
  3: "Canceled",
  4: "No Show",
};

export const renderDetailedItem = (
  fields,
  event,
  events,
  onStartAppointment,
  onFinishAppointment,
  onMarkAsLate,
  onCancelAppointment,
  onNoShow
) => {
  return (
    <>
      {fields.map((_, index) => {
        return (
          <Stack sx={{ p: 1 }} key={index}>
            <Typography
              color="textSecondary"
              noWrap
              className="d-flex align-items-center"
              variant="caption"
            >
              <EventNoteRounded />

              <Typography sx={{ paddingLeft: "8px", fontSize: 12 }}>
                {dayjs(event.start).format("DD MMM YYYY h:mm A")} -{" "}
                {dayjs(event.end).format("DD MMM YYYY h:mm A")}
              </Typography>
            </Typography>
            <Typography
              color="textSecondary"
              noWrap
              className="d-flex align-items-center"
              variant="caption"
            >
              <SupervisorAccountRounded />
              <Typography sx={{ paddingLeft: "8px", fontSize: 12 }}>
                {event.user_name}
              </Typography>
            </Typography>
            <Typography
              key={`loc-${event.event_id}`}
              className="d-flex align-items-center"
              color="textSecondary"
              variant="caption"
              noWrap
            >
              <LocationOn />
              <Typography sx={{ paddingLeft: "8px", fontSize: 12 }}>
                {event.location?.location_name || ""}
              </Typography>
            </Typography>
            <Typography
              key={`services-${event.event_id}`}
              className="d-flex align-items-center"
              color="textPrimary"
              variant="caption"
              noWrap
            >
              <ContentCut className="p-1" />
              <Stack>
                {event.uniqueServices.map((service, i) => (
                  <Typography
                    key={`${service.service_id}${i}`}
                    sx={{
                      paddingLeft: "8px",
                      fontWeight: "bold",
                      fontSize: 12,
                    }}
                  >
                    {service.title}
                  </Typography>
                ))}
              </Stack>
            </Typography>
            {event.appointment_status == ScheduleEntryStatus.Scheduled ? (
              <Stack
                width={"100%"}
                flexDirection={"row"}
                marginTop={2}
                justifyContent={"space-between"}
              >
                <Button
                  color="primary"
                  variant="contained"
                  size="small"
                  onClick={() => onStartAppointment(event.appointmentId)}
                >
                  Start
                </Button>
                {!event.is_late && (
                  <Button
                    sx={{ ml: 1 }}
                    color="primary"
                    variant="contained"
                    size="small"
                    onClick={() => onMarkAsLate(event.appointmentId)}
                  >
                    Late
                  </Button>
                )}
                <Button
                  sx={{ ml: 1 }}
                  color="primary"
                  variant="contained"
                  size="small"
                  onClick={() => onCancelAppointment(event.appointmentId)}
                >
                  Cancel
                </Button>
                <Button
                  sx={{ ml: 1 }}
                  color="primary"
                  variant="contained"
                  size="small"
                  onClick={() => onNoShow(event.appointmentId)}
                >
                  No Show
                </Button>
              </Stack>
            ) : event.appointment_status == ScheduleEntryStatus.InProgress ? (
              <Button
                color="primary"
                variant="contained"
                size="small"
                onClick={() => onFinishAppointment(event.appointmentId)}
              >
                Checkout
              </Button>
            ) : (
              <></>
            )}
            {event.appointment_status == ScheduleEntryStatus.NoShow && (
              <Typography>The client didnt show up</Typography>
            )}
            {event.appointment_status == ScheduleEntryStatus.Canceled && (
              <>
                <Typography>This appointment is cancelled</Typography>
                <Typography>
                  Reason:{" "}
                  {ScheduleCancellationReasonMap[event.cancellation_reason]}
                </Typography>
              </>
            )}
            {event.appointment_status == ScheduleEntryStatus.Finished && (
              <Typography>The appointment is finished</Typography>
            )}
          </Stack>
        );
      })}
    </>
  );
};
