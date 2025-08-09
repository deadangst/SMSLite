import { Button, Stack, Typography } from "@mui/material";
import { LocationOn, ContentCut, X } from "@mui/icons-material";

const  ScheduleEntryStatus = {
    Scheduled: 0,
    InProgress: 1,
    Finished: 2,
    Canceled: 3,
    NoShow: 4,
  }

export const renderDetailedItem = (event, close) => {
  console.log(event);
  return (
    <Stack>
      <Stack sx={{ minHeight: "100px" }}>
        <Stack sx={{ flexDirection: "row" }}>
          <Typography sx={{ flex: 1 }}>Client name</Typography>
          <Button>Edit</Button>
          <Button>Delete</Button>
          <Button onClick={() => close()}>X</Button>
        </Stack>
      </Stack>
      <Stack sx={{ minHeight: "100px", gap: 2 }}>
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
      </Stack>
    </Stack>
  );
};
