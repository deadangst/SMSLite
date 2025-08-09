import { Box, Typography } from "@mui/material";
import { useEffect } from "react";
import { ScheduleEntryStatus } from "./DetailedItem";

export const renderCell = (props, appointmentIdToCopy) => {
  const isDisabled = appointmentIdToCopy !== null;
  const item = props.event;
  const formatTime = (date) => {
    const formattedTime = date.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
    });
    return formattedTime;
  };

  //Get service duration in minutes (converting from ms)
  const serviceDuration = (item.end - item.start) / 1000 / 60;

  // Determine status indicator color for the top right corner
  const statusIndicatorColor =
    item.appointment_status === ScheduleEntryStatus.NoShow ||
    item.appointment_status === ScheduleEntryStatus.Canceled
      ? "#FF5252" // Red for no show or canceled
      : item.appointment_status === ScheduleEntryStatus.InProgress
      ? "#FFC107" // Yellow for in progress (checked in)
      : item.appointment_status === ScheduleEntryStatus.Finished
      ? "#4CAF50" // Green for checked out
      : "transparent"; // No indicator for other statuses

  const scheduleBorder = "1px solid black";
  // item.appointment_status === ScheduleEntryStatus.InProgress
  //   ? "2px solid #1976D2"
  //   : item.appointment_status === ScheduleEntryStatus.Finished
  //   ? "1px solid #E4E4E4"
  //   : item.appointment_status === ScheduleEntryStatus.Canceled
  //   ? "1px dashed gray"
  //   : item.appointment_status === ScheduleEntryStatus.NoShow
  //   ? "1px solid red"
  //   : item.appointment_status === ScheduleEntryStatus.Scheduled &&
  //     item.is_late
  //   ? "1px solid orange"
  //   : "1px solid black";

  return (
    <div
      draggable={true}
      onDragEnd={props.onDragEnd}
      onDragEnter={props.onDragEnter}
      onDragOver={props.onDragOver}
      onDragStart={props.onDragStart}
      className={`schedule-item`}
      style={{
        cursor: isDisabled ? "not-allowed" : "pointer",
        opacity: isDisabled ? 0.5 : 1,
        height: "100%",
        padding: "0px",
        display: "flex",
        borderRadius: "0px",
        border: scheduleBorder,
      }}
      onClick={(e) => {
        if (isDisabled) {
          e.preventDefault();
          e.stopPropagation();
          console.log("Click blocked during copy mode");
          return false;
        }
        if (props.onClick) {
          props.onClick(e);
        }
      }}
      data-start={formatTime(item.start)}
      data-end={formatTime(item.end)}
    >
      <div
        style={{
          width: "10px",
          minWidth: "10px",
          borderRight: "1px solid black",
          backgroundColor:
            item.services[0].service_color ||
            item.services[0].color ||
            item.color,
        }}
      ></div>
      <div
        style={{
          height: "100%",
          width: "100%",
          backgroundColor: "white",
        }}
      >
        {/* {time && (
          <Typography noWrap>
            {formatTime(item.start)} - {formatTime(item.end)}
          </Typography>
        )} */}
        {item?.services?.map((service, index) => (
          <div
            key={`${service.service_id}-${service.event_id}`}
            style={{
              padding: "2px 0px 2px 2px",
              gap: "4px",
              height: "100%",
              width: "100%",
              ...(serviceDuration <= 15 && {
                alignItems: "center",
                display: "flex",
                flexDirection: "row",
              }),
            }}
          >
            {index === 0 && (
              <Typography
                sx={{
                  fontWeight: "800",
                  textTransform: "capitalize",
                  fontSize: 13,
                }}
                noWrap
              >
                {item.client?.client_name || ""}
              </Typography>
            )}
            {serviceDuration <= 15 && (
              <Typography sx={{ fontSize: 13 }} noWrap>
                -
              </Typography>
            )}
            <Typography sx={{ fontSize: 13 }} noWrap>
              {service.title}
            </Typography>
            {service.service_shortcut && (
              <Typography sx={{ fontSize: 12, textWrap: "nowrap" }}>
                ({service.service_shortcut})
              </Typography>
            )}
          </div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          top: "4px",
          right: "4px",
          width: "10px",
          height: "10px",
          borderRadius: "50%",
          backgroundColor: statusIndicatorColor,
        }}
      ></div>
    </div>
  );
};
