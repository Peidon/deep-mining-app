import axios from "axios";

const API = axios.create({
  baseURL: "/api",
});

export const getCompanyList = async (codes: string[]) => {
  const response = await API.get("/get_list_by_codes", {
    params: { codes },
    paramsSerializer: { indexes: null },
  });
  return response.data;
};
