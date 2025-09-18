import React from "react";
import SaidBar from "../../components/js/SaidBar";
// import "./style/style.css";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import ManageAccountsRoundedIcon from "@mui/icons-material/ManageAccountsRounded";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import GridViewIcon from "@mui/icons-material/GridView";
import HourglassTopRoundedIcon from "@mui/icons-material/HourglassTopRounded";
import ArrowDropDownRoundedIcon from "@mui/icons-material/ArrowDropDownRounded";
import ArrowDropUpRoundedIcon from "@mui/icons-material/ArrowDropUpRounded";
import { blue, green, grey, orange, red } from "@mui/material/colors";
import GroupsIcon from "@mui/icons-material/Groups";
import PaidIcon from "@mui/icons-material/Paid";
import AddchartIcon from "@mui/icons-material/Addchart";
import {
  accebt,
  getAccessoriesData,
  getBillData,
  getDataByDate,
  getDrinksData,
  getGeneralData,
  getSupplementsData,
  reject,
} from "../../services";
import { CircularProgress } from "@mui/material";
import QueryBuilderIcon from "@mui/icons-material/QueryBuilder";
import RestoreIcon from "@mui/icons-material/Restore";
import PeopleIcon from "@mui/icons-material/People";
import HourglassBottomRoundedIcon from "@mui/icons-material/HourglassBottomRounded";
import AlertDialog from "../../components/js/DialogConferm";
import CelebrationIcon from "@mui/icons-material/Celebration";
export default function Revers() {
  const [currenSelect, setCurrentSelect] = React.useState("date");
  const [card, setCard] = React.useState([]);
  const [accessor, setAccessor] = React.useState([]);
  const [drink, setDrink] = React.useState([]);
  const [general, setGeneral] = React.useState({});
  const [spuplement, setSupplement] = React.useState([]);
  const [bill, setBill] = React.useState({});
  const [loading, setLoading] = React.useState(false);
  const [selectedItem, setSelectedItem] = React.useState({});
  const [changeState, setChangeState] = React.useState(false);
  const [show, setShow] = React.useState([true, true, true]);
  const handleAccept = async () => {
    try {
      setLoading(false);
      await accebt(selectedItem.id);
      setChangeState(!changeState);
      setCurrentSelect("data");
    } catch (error) {}
  };
  const handleReject = async () => {
    try {
      setLoading(false);
      await reject(selectedItem.id);
      setChangeState(!changeState);
      setCurrentSelect("data");
    } catch (error) {}
  };
  const [data, setData] = React.useState([
    { name: "All", status: true, type: "date", key: 1 },
    { name: "This week", status: false, type: "date", key: 2 },
    { name: "This month", status: false, type: "date", key: 3 },
    { name: "This year", status: false, type: "date", key: 4 },
    { name: "All", status: false, type: "host", key: 1 },
    { name: "Restaurant", status: false, type: "host", key: 2 },
    { name: "Cafe", status: false, type: "host", key: 3 },
    { name: "Bar", status: false, type: "host", key: 4 },
    { name: "Lounge", status: false, type: "host", key: 5 },
    { name: "Park", status: false, type: "host", key: 6 },
    { name: "Theater", status: false, type: "host", key: 7 },
    { name: "Stadium", status: false, type: "host", key: 8 },
    { name: "All", status: false, type: "governorate", key: 1 },
    { name: "Damascus", status: false, type: "governorate", key: 2 },
    { name: "Homs", status: false, type: "governorate", key: 3 },
    { name: "Tartus", status: false, type: "governorate", key: 4 },
    { name: "Aleppo", status: false, type: "governorate", key: 5 },
    { name: "Suwayda", status: false, type: "governorate", key: 6 },
    { name: "Daraa", status: false, type: "governorate", key: 7 },
    { name: "Raqqa", status: false, type: "governorate", key: 8 },
    { name: "All", status: false, type: "status", key: 1 },
    { name: "Pending", status: false, type: "status", key: 2 },
    { name: "Confirm", status: false, type: "status", key: 3 },
    { name: "Rejected", status: false, type: "status", key: 4 },
    { name: "Finished", status: false, type: "status", key: 5 },
    { name: "my data", status: false, type: "mine", key: 5 },
  ]);

  React.useEffect(() => {
    const getData = async () => {
      try {
        const response = await getDataByDate(
          data.find((d) => d.status === true).type,
          data.find((d) => d.status).key
        );
        setCard(response.data);
        if (selectedItem.id) {
          setLoading(true);
        }
      } catch (error) {
        setCard([]);
      }
    };

    getData();
  }, [data, changeState]);
  React.useEffect(() => {
    const getData = async () => {
      if (selectedItem.id) {
        try {
          setLoading(false);
          const responseBill = await getBillData(selectedItem.id);
          setBill(responseBill.data);
          const responseDrink = await getDrinksData(selectedItem.id);
          setDrink(responseDrink.data);
          const responseAccessor = await getAccessoriesData(selectedItem.id);
          setAccessor(responseAccessor.data);
          const responseGeneral = await getGeneralData(selectedItem.id);
          setGeneral(responseGeneral.data);
          const responseSpuplement = await getSupplementsData(selectedItem.id);
          setSupplement(responseSpuplement.data);
          setLoading(true);
        } catch (error) {
          setLoading(false);
          setSelectedItem({});
        }
      }
    };

    getData();
  }, [selectedItem]);
  const GetNoobData = () => {
    return (
      <>
        {Object.keys(bill).map(
          (key) =>
            key != "Food" &&
            key != "Drinks" &&
            key != "accessories" && (
              <tr className={key === "total_price" ? "hrTop" : null} key={key}>
                <th className={key === "total_price" ? "green" : null}>
                  {key === "total_price" ? "Total price" : key}
                </th>
                <th colspan="2">{bill[key]}</th>
              </tr>
            )
        )}
      </>
    );
  };
  return (
    <>
      <div className="homeContainer">
        <SaidBar />
        <div className="section">
          <div className="header">
            <h1 className="h1Header fontFamily no-margin no-padding font-bold">
              Choose the sorting mechanism you want ...
            </h1>
            <button
              onClick={() => {
                setCurrentSelect("mine");
                setData((prevData) =>
                  prevData.map((d) =>
                    d.type === "mine" && d.name === "my data"
                      ? { ...d, status: true }
                      : { ...d, status: false }
                  )
                );
              }}
              className="headerBtn fontFamily font-bold"
            >
              <ManageAccountsRoundedIcon />
              <span>m</span>y reservation
            </button>
          </div>
          <div className="filter">
            <nav className="filter-item filter-small">
              <button
                style={{
                  borderColor: currenSelect === "date" ? blue[400] : "gray",
                }}
                onClick={() => {
                  setCurrentSelect("date");
                  setData((prevData) =>
                    prevData.map((d) =>
                      d.type === "date" && d.name === "All"
                        ? { ...d, status: true }
                        : { ...d, status: false }
                    )
                  );
                }}
              >
                <PendingActionsIcon
                  sx={{
                    color: currenSelect === "date" ? blue[400] : grey[500],
                    width: "2rem",
                    height: "2rem",
                  }}
                />
              </button>
              <button
                style={{
                  borderColor: currenSelect === "host" ? green[400] : "gray",
                }}
                onClick={() => {
                  setCurrentSelect("host");
                  setData((prevData) =>
                    prevData.map((d) =>
                      d.type === "host" && d.name === "All"
                        ? { ...d, status: true }
                        : { ...d, status: false }
                    )
                  );
                }}
              >
                <HomeWorkIcon
                  sx={{
                    color: currenSelect === "host" ? green[400] : grey[500],
                    width: "2rem",
                    height: "2rem",
                  }}
                />
              </button>
              <button
                style={{
                  borderColor:
                    currenSelect === "governorate" ? orange[400] : "gray",
                }}
                onClick={() => {
                  setCurrentSelect("governorate");
                  setData((prevData) =>
                    prevData.map((d) =>
                      d.type === "governorate" && d.name === "All"
                        ? { ...d, status: true }
                        : { ...d, status: false }
                    )
                  );
                }}
              >
                <LocationOnIcon
                  sx={{
                    color:
                      currenSelect === "governorate" ? orange[400] : grey[500],
                    width: "2rem",
                    height: "2rem",
                  }}
                />
              </button>
              <button
                style={{
                  borderColor: currenSelect === "status" ? red[400] : "gray",
                }}
                onClick={() => {
                  setCurrentSelect("status");
                  setData((prevData) =>
                    prevData.map((d) =>
                      d.type === "status" && d.name === "All"
                        ? { ...d, status: true }
                        : { ...d, status: false }
                    )
                  );
                }}
              >
                <RemoveRedEyeIcon
                  sx={{
                    color: currenSelect === "status" ? red[400] : grey[500],
                    width: "2rem",
                    height: "2rem",
                  }}
                />
              </button>
            </nav>
            <div className="filter-item filter-big">
              {data.map((item, key) => {
                if (item.type === currenSelect) {
                  return (
                    <button
                      className={
                        item.status && item.type === "date"
                          ? "selectedDate"
                          : item.status && item.type === "host"
                          ? "selectedHost"
                          : item.status && item.type === "governorate"
                          ? "selectedGovernorate"
                          : item.status && item.type === "status"
                          ? "selectedStatus"
                          : null
                      }
                      key={key}
                      onClick={() => {
                        setData(
                          data.map((d, index) => ({
                            ...d,
                            status: index === key,
                          }))
                        );
                      }}
                    >
                      {item.name}
                    </button>
                  );
                }
                return null;
              })}
            </div>
          </div>
          <div className="bodyContent">
            <div className="cardSection">
              {Array.isArray(card) ? (
                card.map((item, key) => {
                  return (
                    <div
                      onClick={() => {
                        setSelectedItem(item);
                      }}
                      className="cardItem"
                      style={{ border: `3px solid ${item.color}` }}
                      key={key}
                    >
                      <div className="money">
                        <PeopleIcon />
                        {item.num_people_invited}
                      </div>
                      <div className="cardContent fontFamily">
                        <h1> {item.name}</h1>
                        <p>
                          <PendingActionsIcon />
                          Date:{item.date}
                        </p>
                        <p>
                          <QueryBuilderIcon />
                          Start time: <span>{item.start_time}</span>
                        </p>
                        <p>
                          <RestoreIcon />
                          End time: <span>{item.end_time}</span>
                        </p>
                        <p>
                          <img src={item.icon} alt="" />
                          Status:{" "}
                          <span style={{ color: item.color }}>
                            {item.verified}
                          </span>
                        </p>
                      </div>
                      <div className="divImage">
                        <img src={item.logo} alt="" />
                      </div>
                    </div>
                  );
                })
              ) : (
                <h1>لا يوجد نتائج</h1>
              )}
            </div>
            {card && card.length && (
              <>
                {selectedItem && selectedItem.id ? (
                  <div className="contentData">
                    {loading ? (
                      <>
                        <div className="hItem">
                          <span className="general">General</span>
                          <div className="span2">
                            <div className="dateItem">
                              {" "}
                              <h6>{general.days}</h6>
                              <div>
                                <span>days</span>
                              </div>
                            </div>
                            <div className="dateItem">
                              <h6>
                                {general.time[0] + general.time[1]}{" "}
                                {general.time[2]}{" "}
                                {general.time[3] + general.time[4]}{" "}
                              </h6>
                              <div>
                                <span style={{ paddingRight: "10px" }}>
                                  hour
                                </span>
                                <span>min</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="generalData">
                          <div>
                            <div className="icon">
                              <PendingActionsIcon
                                sx={{
                                  width: "3rem",
                                  height: "3rem",
                                  color: blue[400],
                                }}
                              />
                            </div>
                            <h3>{general.date}</h3>
                            <h2>Date</h2>
                          </div>
                          <div>
                            <div className="icon">
                              <GridViewIcon
                                sx={{
                                  width: "3rem",
                                  height: "3rem",
                                  color: orange[400],
                                }}
                              />
                            </div>
                            <h3>{general.verified}</h3>
                            <h2>Status</h2>
                          </div>
                          <div>
                            <div className="icon">
                              <HourglassTopRoundedIcon
                                sx={{
                                  width: "3rem",
                                  height: "3rem",
                                  color: green[400],
                                }}
                              />
                            </div>
                            <h3>{general.start_time}</h3>
                            <h2>Start</h2>
                          </div>
                          <div>
                            <div className="icon">
                              <HourglassBottomRoundedIcon
                                sx={{
                                  width: "3rem",
                                  height: "3rem",
                                  color: red[400],
                                }}
                              />
                            </div>
                            <h3>{general.end_time}</h3>
                            <h2>End</h2>
                          </div>
                          <div>
                            <div className="icon">
                              <CelebrationIcon
                                sx={{
                                  width: "3rem",
                                  height: "3rem",
                                  color: "#A71E4A",
                                }}
                              />
                            </div>
                            <h3>{general.event}</h3>
                            <h2>Event</h2>
                          </div>
                        </div>

                        <hr />
                        <h1 className="flex">
                          <span>Supplements</span>
                          {general.invitation_type != "Private" && (
                            <span className="span22">
                              <GroupsIcon />
                              {general.num_people_joined}
                            </span>
                          )}
                        </h1>
                        <h1
                          className="menu-item"
                          onClick={() => {
                            setShow((prevShow) => {
                              const newShow = [...prevShow];
                              newShow[0] = !newShow[0];
                              return newShow;
                            });
                          }}
                        >
                          <span className="item-name"> food</span>
                          <span className="dots"></span>
                          <span className="item-icon">
                            {show[0] ? (
                              <ArrowDropDownRoundedIcon
                                sx={{ width: "2rem", height: "2rem" }}
                              />
                            ) : (
                              <ArrowDropUpRoundedIcon
                                sx={{ width: "2rem", height: "2rem" }}
                              />
                            )}
                          </span>
                        </h1>
                        {show[0] ? (
                          <div className="showContent">
                            {spuplement.map((item) => {
                              return (
                                <div className="showItem">
                                  <img src={item.picture} alt="" />
                                  <h2>{item.name}</h2>
                                  <h3>
                                    <AddchartIcon />
                                    {item.description}
                                  </h3>
                                  <h3>
                                    <PaidIcon /> price: {item.price}
                                  </h3>
                                  <div className="money ">{item.quantity}</div>
                                </div>
                              );
                            })}
                          </div>
                        ) : null}
                        <h1
                          className="menu-item"
                          onClick={() => {
                            setShow((prevShow) => {
                              const newShow = [...prevShow];
                              newShow[1] = !newShow[1];
                              return newShow;
                            });
                          }}
                        >
                          <span className="item-name"> drinks</span>
                          <span className="dots"></span>
                          <span className="item-icon">
                            {show[1] ? (
                              <ArrowDropDownRoundedIcon
                                sx={{ width: "2rem", height: "2rem" }}
                              />
                            ) : (
                              <ArrowDropUpRoundedIcon
                                sx={{ width: "2rem", height: "2rem" }}
                              />
                            )}
                          </span>
                        </h1>
                        {show[1] ? (
                          <div className="showContent">
                            {drink.map((item) => {
                              return (
                                <div className="showItem">
                                  <img src={item.picture} alt="" />
                                  <h2>{item.name}</h2>
                                  <h3>
                                    <AddchartIcon />
                                    {item.description}
                                  </h3>
                                  <h3>
                                    <PaidIcon /> price: {item.price}
                                  </h3>
                                  <div className="money ">{item.quantity}</div>
                                </div>
                              );
                            })}
                          </div>
                        ) : null}
                        <h1
                          className="menu-item"
                          onClick={() => {
                            setShow((prevShow) => {
                              const newShow = [...prevShow];
                              newShow[2] = !newShow[2];
                              return newShow;
                            });
                          }}
                        >
                          <span className="item-name"> accessory</span>
                          <span className="dots"></span>
                          <span className="item-icon">
                            {show[2] ? (
                              <ArrowDropDownRoundedIcon
                                sx={{ width: "2rem", height: "2rem" }}
                              />
                            ) : (
                              <ArrowDropUpRoundedIcon
                                sx={{ width: "2rem", height: "2rem" }}
                              />
                            )}
                          </span>
                        </h1>
                        {show[2] ? (
                          <div className="showContent">
                            {accessor.map((item) => {
                              return (
                                <div className="showItem">
                                  <img src={item.picture} alt="" />
                                  <h2>{item.name}</h2>
                                  <h3>
                                    <AddchartIcon />
                                    {item.description}
                                  </h3>
                                  <h3>
                                    <PaidIcon /> price: {item.price}
                                  </h3>
                                </div>
                              );
                            })}
                            {accessor.map((item) => {
                              return (
                                <div className="showItem">
                                  <img src={item.picture} alt="" />
                                  <h2>{item.name}</h2>
                                  <h3>
                                    <AddchartIcon />
                                    {item.description}
                                  </h3>
                                  <h3>
                                    <PaidIcon /> price: {item.price}
                                  </h3>
                                  <div className="money ">{item.quantity}</div>
                                </div>
                              );
                            })}
                          </div>
                        ) : null}
                        <hr />
                        <h1 className="bill">Bill</h1>
                        <div className="tables">
                          <ul className="table1">
                            <li>
                              <h1>Food</h1>
                              <p>{bill.Food}</p>
                            </li>
                            <li>
                              <h1>Drinks</h1>
                              <p>{bill.Drinks}</p>
                            </li>
                            <li>
                              <h1>accessories</h1>
                              <p>{bill.accessories}</p>
                            </li>
                          </ul>
                          <table className="table2">{GetNoobData()}</table>
                        </div>
                        <div className="actionContent">
                          {general.verified === "Pending" && (
                            // data[data.length - 1].type === currenSelect &&
                            <>
                              <AlertDialog
                                nrOfLevels={5}
                                type={false}
                                returnRes={(returnData) => {
                                  if (returnData === true) {
                                    handleReject();
                                  }
                                }}
                              />
                              <AlertDialog
                                type={true}
                                returnRes={(returnData) => {
                                  if (returnData === true) {
                                    handleAccept();
                                  }
                                }}
                              />
                            </>
                          )}
                        </div>
                      </>
                    ) : (
                      <div className="loading">
                        <CircularProgress
                          sx={{ width: "8rem", height: "8rem" }}
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="contentData notFound">
                    <img src="/change.jpg" alt="" />
                    <h1>Select reservation to see his details ...</h1>
                  </div>
                )}
              </>
            )}
            {!card ||
              (!card.length && (
                <div className="contentData notFound">
                  <img src="/change.jpg" alt="" />
                  <h1>Select reservation to see his details ...</h1>
                </div>
              ))}
          </div>
        </div>
      </div>
    </>
  );
}

 
