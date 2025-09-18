import axios from "axios";
// import FileSaver from "file-saver";
import Cookies from "universal-cookie";
const cookies = new Cookies();
const token = cookies.get("Barer");
const config = {
  headers: {
    Accept: "*/*",
    Authorization: "Bearer " + token,
  },
};

async function getDataByDate(selected, type) {
  var api = "byDate";

  switch (selected) {
    case "status":
      api = "byState";
      break;
    case "mine":
      api = "mine";
      break;
    case "host":
      api = "byHost";

      break;
    case "governorate":
      api = "byGovernorate";

      break;
    default:
      break;
  }
  const data = {
    type: type,
  };
  if (api === "mine") {
    return await axios.get(
      `http://192.168.101.124:8000/api/get/reservation/${api}`,
      config
    );
  }
  return await axios.post(
    `http://192.168.101.124:8000/api/get/reservation/${api}`,
    data,
    config
  );
}
async function getGeneralData(index) {
  return await axios.get(
    `http://192.168.101.124:8000/api/get/reservation/details/general/${index}`,
    config
  );
}
async function getSupplementsData(index) {
  return await axios.get(
    `http://192.168.101.124:8000/api/admin/events/${index}/supplements/food`,
    config
  );
}
async function getDrinksData(index) {
  return await axios.get(
    `http://192.168.101.124:8000/api/admin/events/${index}/supplements/drinks`,
    config
  );
}
async function getAccessoriesData(index) {
  return await axios.get(
    `http://192.168.101.124:8000/api/admin/events/${index}/supplements/accessories`,
    config
  );
}
async function getBillData(index) {
  return await axios.get(
    `http://192.168.101.124:8000/api/get/reservation/details/bill/${index}`,
    config
  );
}
async function accebt(index) {
  return await axios.post(
    `http://192.168.101.124:8000/api/admin/events/${index}/accept`,
    {},
    config
  );
}
async function reject(index) {
  return await axios.post(
    `http://192.168.101.124:8000/api/admin/events/${index}/reject`,
    {},
    config
  );
}

//method page 2
async function weeklyStatistics() {
  return await axios.get(
    `http://192.168.101.124:8000/api/admin/weekly-statistics`,
    config
  );
}
async function masculinity() {
  return await axios.get(
    `http://192.168.101.124:8000/api/get/statistics/masculinity`,
    config
  );
}
async function femininity() {
  return await axios.get(
    `http://192.168.101.124:8000/api/get/statistics/femininity`,
    config
  );
}
async function userExperience() {
  return await axios.get(
    `http://192.168.101.124:8000/api/get/statistics/UserExperience`,
    config
  );
}
async function reservation() {
  return await axios.get(
    `http://192.168.101.124:8000/api/get/statistics/reservation`,
    config
  );
}
async function sales() {
  return await axios.get(
    `http://192.168.101.124:8000/api/get/statistics/sales`,
    config
  );
}
async function profits() {
  return await axios.get(
    `http://192.168.101.124:8000/api/get/statistics/profits`,
    config
  );
}
async function getTotal() {
  return await axios.get(
    `http://192.168.101.124:8000/api/get/statistics/Rating`,
    config
  );
}

export {
  getTotal,
  reservation,
  sales,
  profits,
  userExperience,
  femininity,
  masculinity,
  weeklyStatistics,
  accebt,
  reject,
  getDataByDate,
  getBillData,
  getAccessoriesData,
  getDrinksData,
  getGeneralData,
  getSupplementsData,
};
