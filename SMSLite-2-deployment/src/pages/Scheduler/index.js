import { useCallback, useContext, useEffect, useRef, useState } from "react";
import {
  Stack,
  Typography,
  IconButton,
  Button,
  Alert,
  Snackbar,
} from "@mui/material";
import { Scheduler } from "@aldabil/react-scheduler";
import dayjs from "dayjs";
import ViewMode from "./ViewMode";
import CustomEditor from "./CustomEditor";
import ConfirmationModal, { ConfirmationType } from "./ConfirmationModal";
import CheckoutSummaryModal from "./CheckoutSummaryModal";
import {
  weekConfig,
  dayConfig,
  resourceFields,
  groupedSchedules,
  SchedulerAPI,
} from "./config";
import { renderCell } from "./CellItem";
import { getFields } from "./Fields";
import { renderDetailedItem } from "./DetailedItem";
import stringToColor from "string-to-color";
import LoadIndicator from "devextreme-react/load-indicator";
import { baseAxios, Context } from "../../utils/config";
import "./style.scss";
import { useAuth } from "../../contexts/auth";
import notify from "devextreme/ui/notify";
import CancelModal from "./CancelModal";
import CloseIcon from "@mui/icons-material/Close";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { useScheduler } from "./useScheduler";
import { ScheduleEntryStatus } from "./DetailedItem";

function CustomScheduler() {
  const calendarRef = useRef();
  const {
    setEvents,
    setResources,
    view,
    setView,
    events,
    resources,
    selectedDate,
    setSelectedDate,
  } = useScheduler();

  const { dataset, setDataset, location, setLocation } = useContext(Context);
  const [loading, setLoading] = useState(false);
  const [cancellingAppointmentId, setCancellingAppointmentId] = useState(null);
  const [checkoutData, setCheckoutData] = useState(null);
  const [appointmentIdToCopy, setAppointmentIdToCopy] = useState(null);
  const processingCopyRef = useRef(false);

  const [dialogPayload, setDialogPayload] = useState(null);
  const { user } = useAuth();
  let userCredentials = {
    Barcode: user.barcode,
    Role: user.role,
    Organization: user.org,
    Location: user.location_id,
  };

  const fetchRemote = useCallback(() => {
    setLoading(true);
    return baseAxios.post(SchedulerAPI.get, userCredentials).then((res) => {
      const result = {
        ...res.data,
        stylists: res.data?.stylists?.map((stylist) => ({
          ...stylist,
          color: stringToColor(stylist.user_name),
        })),
        schedules: groupedSchedules(res.data?.schedules),
        locations: [
          { location_id: -1, location_name: "All Locations" },
          ...(res.data?.locations || []),
        ],
      };

      setDataset(result);
      setEvents(result.schedules);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    fetchRemote();

    return () => {
      localStorage.removeItem("location");
    };
  }, []);

  const adjustUI = () => {
    const items = document.querySelectorAll(".rs__event__item");

    items.forEach((item) => {
      const scheduleItem = item.querySelector(".schedule-item");
      if (scheduleItem) {
        const startTime = scheduleItem.getAttribute("data-start");
        const endTime = scheduleItem.getAttribute("data-end");

        // Calculate top value
        const startMoment = dayjs(startTime, "HH:mm");
        const dayStart = dayjs().startOf("day").hour(9).minute(0);
        const top =
          Math.floor(startMoment.diff(dayStart, "minute") / 15) * 30 + "px";

        // Calculate height value
        const duration = dayjs(endTime, "HH:mm").diff(startMoment, "minute");
        const height = Math.floor(duration / 15) * 30 + "px";

        item.style.top = top;
        item.style.height = height;
      }
    });
  };

  useEffect(() => {
    if (!loading && (view === "week" || view === "day")) {
      adjustUI();
    }
  });

  const refreshData = async () => {
    const res = await baseAxios.post(SchedulerAPI.get, userCredentials);

    const result = {
      ...res.data,
      stylists: res.data?.stylists.map((stylist) => ({
        ...stylist,
        color: stringToColor(stylist.user_name),
      })),
      schedules: groupedSchedules(res.data?.schedules),
      locations: res.data?.locations
        ? [
            { location_id: -1, location_name: "All Locations" },
            ...res.data.locations,
          ]
        : [{ location_id: -1, location_name: "All Locations" }],
    };

    setDataset(result);
    setEvents(result.schedules);
  };

  const handleDelete = async (deletedId) => {
    const eventTodelete = dataset.schedules.find(
      (x) => x.appointmentId === deletedId
    );

    if (!eventTodelete) {
      notify("Scheduled event does not exist.", "Error", 3000);
      return;
    }

    const res = await baseAxios.delete(SchedulerAPI.delete, {
      data: {
        scheduleEntryId: deletedId,
      },
    });
    if (res.status === 200) {
      refreshData();

      return deletedId;
    }
  };

  const onMove = async (e, time, data) => {
    const res = await baseAxios.put(SchedulerAPI.modify, {
      start: dayjs(time)
        .tz("Africa/Abidjan", false)
        .format("YYYY-MM-DD HH:mm:ss"),
      user_id: data.user_id,
      location_id: data.location.location_id,
      client_id: data.client.client_id,
      services: data.uniqueServices,
      schedule_entry_id: data.appointmentId,
    });

    if (res.status === 200) {
      refreshData();

      return {};
    }
  };

  const handleLocation = (value) => {
    if (!value) {
      setLocation({ location_id: -1, location_name: "All Locations" });
      localStorage.setItem(
        "location",
        JSON.stringify({ location_id: -1, location_name: "All Locations" })
      );
      setResources(dataset.stylists);
    } else if (value.location_id === -1) {
      setLocation(value);
      localStorage.setItem("location", JSON.stringify(value));
      setResources(dataset.stylists);
    } else {
      setLocation(value);
      localStorage.setItem("location", JSON.stringify(value));
      setResources(
        dataset.stylists.filter(
          (stylist) => stylist.location_id === value.location_id
        )
      );
    }
  };

  useEffect(() => {
    if (dataset.schedules) {
      const filteredSchedule = dataset.schedules.filter((schedule) => {
        let scheduleInLocation = true;
        if (location && location.location_id !== -1) {
          scheduleInLocation =
            schedule.location.location_id === location.location_id;
        }

        return (
          dayjs(schedule.start).isSame(selectedDate, view) && scheduleInLocation
        );
      });

      if (dataset.stylists) {
        const filteredStylists = dataset.stylists.filter((stylist) => {
          let stylistInLocation = true;
          if (location && location.location_id !== -1) {
            stylistInLocation = stylist.location_id === location.location_id;
          }

          const hasSchedule = filteredSchedule.find(
            (schedule) =>
              schedule.user_id === stylist.user_id &&
              dayjs(schedule.start).isSame(selectedDate, view) &&
              stylistInLocation
          );

          return hasSchedule;
        });
        calendarRef.current?.scheduler?.handleState(
          filteredStylists,
          "resources"
        );
        setResources(filteredStylists);
      }
    }
  }, [selectedDate, view, dataset, location]);

  const handleConfirmDialog = async (payload) => {
    if (!payload.appointmentId || !payload.dialogType) return;

    let res;

    switch (payload.dialogType) {
      case ConfirmationType.CHECK_IN:
        res = await baseAxios.post("/scheduler/checkin", {
          appointmentId: payload.appointmentId,
          isLate: payload.isLate,
        });
        if (res.status === 200) {
          notify("Client checked in", "success", 3000);
          refreshData();
        }
        break;
      case ConfirmationType.CHECK_OUT:
        {
          const appointmentToCheckout = dataset.schedules.find(
            (s) => s.appointmentId === payload.appointmentId
          );
          if (appointmentToCheckout) {
            setCheckoutData(appointmentToCheckout);
          }
          setDialogPayload(null);
        }
        break;
      case ConfirmationType.CANCEL:
        setCancellingAppointmentId(payload.appointmentId);
        break;
      case ConfirmationType.NO_SHOW:
        res = await baseAxios.post("/scheduler/noShow", {
          appointmentId: payload.appointmentId,
        });
        if (res.status === 200) {
          notify("Appointment marked as No Show", "success", 3000);
          refreshData();
        }
        break;
      case ConfirmationType.LATE:
        res = await baseAxios.post("/scheduler/late", {
          appointmentId: payload.appointmentId,
        });
        if (res.status === 200) {
          notify("Client marked late", "success", 3000);
          refreshData();
        }
        break;
    }

    if (res && res?.status !== 200) {
      notify("Error processing request", "Error", 3000);
    }
    setDialogPayload(null);
  };

  const handleCheckoutConfirm = async (checkoutDetails) => {
    try {
      const res = await baseAxios.post("/scheduler/checkout", {
        appointmentId: checkoutData.appointmentId,
        paymentMethod: checkoutDetails.paymentMethod,
        receiptEmail: checkoutDetails.emailAddress,
        services: checkoutDetails.savedSelectedServices,
        clientId: checkoutData.client.client_id,
        stylistId: checkoutData.user_id,
        locationId: checkoutData.location.location_id,
        totalAmount: checkoutDetails.totalAmount,
        tip: checkoutDetails.tipAmount,
      });

      if (res.status === 200) {
        notify("Client checked out successfully", "success", 3000);
        refreshData();
      }
    } catch (error) {
      notify("Error during checkout", "error", 3000);
    }
    setCheckoutData(null);
  };

  const handleCloseDialog = () => {
    setDialogPayload(null);
  };

  const onStartAppointment = (appointmentId) => {
    // Check if appointment is more than 10 minutes late
    const appointment = dataset.schedules.find(
      (s) => s.appointmentId === appointmentId
    );

    if (!appointment) {
      notify("Appointment not found", "error", 3000);
      refreshData();
      return;
    }

    const isLate = appointment.isLate
      ? appointment.isLate
      : dayjs().diff(dayjs(appointment.start), "minute") > 10;

    setDialogPayload({
      isLate,
      appointmentId,
      dialogType: ConfirmationType.CHECK_IN,
    });
  };

  const onFinishAppointment = (appointmentId) => {
    setDialogPayload({ appointmentId, dialogType: ConfirmationType.CHECK_OUT });
  };

  const onCancelAppointment = (appointmentId) => {
    setDialogPayload({ appointmentId, dialogType: ConfirmationType.CANCEL });
  };

  const onNoShow = (appointmentId) => {
    setDialogPayload({ appointmentId, dialogType: ConfirmationType.NO_SHOW });
  };

  const onMarkAsLate = (appointmentId) => {
    setDialogPayload({ appointmentId, dialogType: ConfirmationType.LATE });
  };

  const handleCancelAppointmentConfirmed = async (reason) => {
    const res = await baseAxios.post("/scheduler/cancel", {
      appointmentId: cancellingAppointmentId,
      reason,
    });
    setCancellingAppointmentId(null);
    if (res.status === 200) {
      notify("Appointment canceled", "success", 3000);
      refreshData();
    }
  };

  const handleCopyAppointment = (appointmentId) => {
    setAppointmentIdToCopy(appointmentId);
  };
  const handleSnackbarClose = () => {
    setAppointmentIdToCopy(null);
    processingCopyRef.current = false;
  };

  const handleProcessCopyAppointment = async (newDate, appointmentId) => {
    try {
      setLoading(true);

      if (processingCopyRef.current) {
        return;
      }
      processingCopyRef.current = true;

      const appointmentEvents = events.filter(
        (e) => e.appointmentId === appointmentId
      );
      if (!appointmentEvents.length) {
        notify("No services found for this appointment.", "error", 3000);
        processingCopyRef.current = false;
        setAppointmentIdToCopy(null);
        setLoading(false);
        return;
      }

      const originalStart = appointmentEvents[0].start;
      const newStart = new Date(newDate);
      const offsetMs = newStart - new Date(originalStart);

      let overlapStart = null;
      for (const event of appointmentEvents) {
        for (const service of event.services) {
          const origServiceStart = dayjs(service.serviceStart).tz(
            "Africa/Abidjan",
            true
          );
          const origServiceEnd = dayjs(service.serviceEnd).tz(
            "Africa/Abidjan",
            true
          );
          const newServiceStart = origServiceStart.add(offsetMs, "ms");
          const newServiceEnd = origServiceEnd.add(offsetMs, "ms");

          const todayEvents = events.filter(
            (x) =>
              x.user_id === event.user_id &&
              x.appointment_status !== ScheduleEntryStatus.Canceled &&
              new Date(
                dayjs(x.start).year(),
                dayjs(x.start).month(),
                dayjs(x.start).date()
              ).getTime() ===
                new Date(
                  newServiceStart.year(),
                  newServiceStart.month(),
                  newServiceStart.date()
                ).getTime()
          );
          for (const otherEvent of todayEvents) {
            for (const otherService of otherEvent.services) {
              const otherStart = new Date(otherService.serviceStart).getTime();
              const otherEnd = new Date(otherService.serviceEnd).getTime();

              if (newServiceStart <= otherStart && newServiceEnd > otherStart) {
                if (
                  !overlapStart ||
                  otherStart < overlapStart.toDate().getTime()
                ) {
                  overlapStart = dayjs(otherStart).utc(false);
                }
              } else if (
                newServiceStart > otherStart &&
                newServiceStart < otherEnd
              ) {
                if (!overlapStart || newServiceStart < overlapStart) {
                  overlapStart = newServiceStart;
                }
              }
            }
          }
        }
      }

      if (overlapStart) {
        const confirmResult = window.confirm(
          `Upon scheduling this service, the stylist will be double-booked starting at ${dayjs(
            overlapStart
          )
            .utc(true)
            .format("h:mm A")}. Would you like to proceed?`
        );

        if (!confirmResult) {
          await new Promise((resolve) => setTimeout(resolve, 300));
          processingCopyRef.current = false;
          return;
        }
      }

      const res = await baseAxios.post("/scheduler/copyAppointment", {
        appointmentId: appointmentId,
        start: dayjs(newDate).format("YYYY-MM-DD HH:mm:ss"),
      });

      if (res.status === 200) {
        notify("Appointment copied", "success", 3000);
        setAppointmentIdToCopy(null);
        await refreshData();
        processingCopyRef.current = false;
      }
    } catch (error) {
      console.error("Error during copy appointment:", error);
      notify("Error during copy appointment", "error", 3000);
      processingCopyRef.current = false;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`scheduler-wrapper viewmode-${view}`}>
      <h2 className={"content-block"} style={{ marginRight: "20px" }}>
        Service Scheduler
      </h2>
      <div className={"content-block"}>
        <ViewMode
          locations={dataset.locations || []}
          handleChange={handleLocation}
          fetchRemote={fetchRemote}
        />
        <div className={`scheduler-box ${loading ? "loading" : ""}`}>
          {loading && (
            <div className="loading">
              <LoadIndicator />
            </div>
          )}
          {dataset.stylists && !loading && (
            <Scheduler
              key={`${appointmentIdToCopy || "scheduler"}-${
                events.length
              }-${JSON.stringify(events[0]?.appointmentId || "")}`}
              ref={calendarRef}
              timeZone="Africa/Abidjan"
              events={events}
              selectedDate={selectedDate}
              onSelectedDateChange={setSelectedDate}
              view={view}
              week={weekConfig}
              day={dayConfig}
              onViewChange={(view) => setView(view)}
              resourceFields={resourceFields}
              eventRenderer={(props) => renderCell(props, appointmentIdToCopy)}
              customViewer={(event, close) => {
                if (appointmentIdToCopy) {
                  close();
                  return null;
                }
                const [appointmentIdToDelete, setAppointmentIdToDelete] =
                  useState(null);

                return (
                  <Stack>
                    <Stack
                      sx={{ backgroundColor: "#03a9f4", color: "#fff", p: 1 }}
                    >
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        <IconButton onClick={close} size="small">
                          <CloseIcon sx={{ color: "#fff" }} />
                        </IconButton>
                        {appointmentIdToDelete ? (
                          <Stack sx={{ flexDirection: "row" }}>
                            <Button
                              variant="text"
                              sx={{
                                color: "red",
                              }}
                              onClick={() => {
                                handleDelete(appointmentIdToDelete);
                                setAppointmentIdToDelete(null);
                                close();
                              }}
                            >
                              Delete
                            </Button>
                            <Button
                              variant="text"
                              sx={{ color: "white" }}
                              onClick={() => {
                                setAppointmentIdToDelete(null);
                              }}
                            >
                              Cancel
                            </Button>
                          </Stack>
                        ) : (
                          <Stack direction="row" spacing={1}>
                            <IconButton
                              size="small"
                              onClick={() => {
                                handleCopyAppointment(event.appointmentId);
                                close();
                              }}
                            >
                              <ContentCopyIcon sx={{ color: "#fff" }} />
                            </IconButton>
                            <IconButton
                              size="small"
                              onClick={() => {
                                calendarRef.current?.scheduler?.triggerDialog(
                                  true,
                                  event
                                );
                              }}
                            >
                              <EditIcon sx={{ color: "#fff" }} />
                            </IconButton>
                            <IconButton
                              size="small"
                              onClick={() => {
                                setAppointmentIdToDelete(event.appointmentId);
                              }}
                            >
                              <DeleteIcon sx={{ color: "#fff" }} />
                            </IconButton>
                          </Stack>
                        )}
                      </Stack>

                      <Typography variant="h6">{event.title}</Typography>
                    </Stack>
                    {renderDetailedItem(
                      getFields({ stylists: resources }),
                      event,
                      events,
                      onStartAppointment,
                      onFinishAppointment,
                      onMarkAsLate,
                      onCancelAppointment,
                      onNoShow
                    )}
                  </Stack>
                );
              }}
              fields={getFields({ stylists: resources })}
              customEditor={(scheduler) => {
                if (appointmentIdToCopy) {
                  handleProcessCopyAppointment(
                    scheduler.state.start.value,
                    appointmentIdToCopy
                  );
                  scheduler.close();
                  return null;
                }

                return (
                  <CustomEditor
                    refreshData={refreshData}
                    scheduler={scheduler}
                    dataset={dataset}
                  />
                );
              }}
              disableViewer={false}
              onDelete={handleDelete}
              onEventDrop={onMove}
              draggable={true}
              renderDeps={[dataset]}
            />
          )}
        </div>
      </div>
      {Boolean(dialogPayload) && (
        <ConfirmationModal
          payload={dialogPayload}
          onClose={handleCloseDialog}
          onConfirm={handleConfirmDialog}
        />
      )}
      <CancelModal
        open={Boolean(cancellingAppointmentId)}
        onClose={() => setCancellingAppointmentId(null)}
        onConfirm={({ reason }) => {
          handleCancelAppointmentConfirmed(reason);
        }}
      />
      {Boolean(checkoutData) && (
        <CheckoutSummaryModal
          open={Boolean(checkoutData)}
          onClose={() => {
            setCheckoutData(null);
          }}
          onConfirm={handleCheckoutConfirm}
          appointment={checkoutData}
        />
      )}
      <Snackbar
        open={!!appointmentIdToCopy}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity="warning"
          sx={{ width: "100%" }}
        >
          Select a time and date to make a copy of the appointment.
        </Alert>
      </Snackbar>
    </div>
  );
}

// const SchedulerTimeline = ({
//   startTime,
//   endTime,
//   timeStep: timeStepInMinutes,
// }) => {
//   const numberOfSlots = Math.floor(
//     ((endTime - startTime) * 60) / timeStepInMinutes
//   );

//   const timeSlots = [];
//   for (let i = 0; i <= numberOfSlots; i++) {
//     let hour = Math.floor((i * timeStepInMinutes) / 60) + startTime;
//     const minute = (i * timeStepInMinutes) % 60;
//     let formattedTime = "";
//     let period = "";

//     if (hour >= 12) {
//       period = "PM";
//       if (hour > 12) {
//         hour -= 12;
//       }
//     } else {
//       period = "AM";
//       if (hour === 0) {
//         hour = 12;
//       }
//     }

//     formattedTime = `${hour}:${minute.toString().padStart(2, "0")} ${period}`;

//     const className = i % 4 === 0 ? "item hour" : "item";

//     timeSlots.push(
//       <div key={i} className={className}>
//         {formattedTime}
//       </div>
//     );
//   }

//   return <div className="scheduler-timeline">{timeSlots}</div>;
// };

export default CustomScheduler;
