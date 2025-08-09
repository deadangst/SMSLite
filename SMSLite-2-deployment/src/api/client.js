import axios from "axios";
import { BASE_ENDPOINT, PAGE_SIZE } from "../utils/config";

const loadClientPage = async (page, params, token, result) => {
  const res = await axios.get(`${BASE_ENDPOINT}/cdc/entity/Client/changes`, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      Authorization: token,
    },
    params: {
      ...params,
      PageNumber: page,
    },
  });

  if (res.status === 200) {
    result.push(...res.data?.data);
    if (res.data?.data?.length === PAGE_SIZE) {
      page += 1;
      await loadClientPage(page, params, token, result);
    }
  }
};

export const syncClient = async ({
  tenantId,
  locationId,
  token,
  starttime,
}) => {
  const result = [];
  const params = {
    tenantid: tenantId,
    locationid: locationId,
    ItemsPerPage: PAGE_SIZE,
    StartDate: starttime,
  };

  try {
    await loadClientPage(0, params, token, result);
    return result;
  } catch (error) {
    console.log("syncClient-error", error);
  }
};

export const syncMeevoData = async () => {
  try {
    const result = await baseAxios.post(`gateway/rza8oastbc`);
    console.log("syncMeevoData", result);
    if (result.data?.statusCode && result.data?.statusCode === 200) {
      return true;
    } else {
      return false;
    }
  } catch (err) {
    console.log(err);
  }
};

export const loadMeevo = async () => {
  try {
    const result = await baseAxios.post(`gateway/3jc3slzbe8`);
    console.log("loadMeevo", result);
    return result;
  } catch (err) {
    console.log(err);
  }
};
