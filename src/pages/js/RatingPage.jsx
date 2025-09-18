import React from "react";
import SaidBar from "../../components/js/SaidBar";
// import "./style/style.css";
import { BarChart, Gauge, gaugeClasses } from "@mui/x-charts";
import { CircularProgress, Rating, Stack } from "@mui/material";
import { blue, green, orange, red, yellow } from "@mui/material/colors";
import StarIcon from "@mui/icons-material/Star";
import {
  femininity,
  getTotal,
  masculinity,
  profits,
  reservation,
  sales,
  userExperience,
  weeklyStatistics,
} from "../../services";
import ArrowDropDownRoundedIcon from "@mui/icons-material/ArrowDropDownRounded";
import ArrowDropUpRoundedIcon from "@mui/icons-material/ArrowDropUpRounded";
function RatingPage() {
  const [loading, setLoading] = React.useState(false);
  const [uData, setUdata] = React.useState([]);
  const [pData, setPdata] = React.useState([]);
  const [cData, setCdata] = React.useState([]);
  const [xLabels, setxLabels] = React.useState([]);
  const [masculinityData, setMasculinityData] = React.useState(0);
  const [femininityData, setFemininityData] = React.useState(0);
  const [show, setShow] = React.useState([true, true, true, true]);
  const [reservationData, setReservationData] = React.useState([]);
  const [salesData, setSalesData] = React.useState([]);
  const [profitsData, setprofitsData] = React.useState([]);
  const [total, setTotal] = React.useState([]);
  const [userExperienceData, setuserExperienceData] = React.useState([]);

  const userExperience_color = [
    '#443391',
    '#3E5EAB',
    '#1495CF'
  ]

  const reservation_color = [
    '#60B246',
    '#D1DC36',
    '#F2EB3B'
  ]

  const sales_color = [
    '#F8BD19',
    '#F69B21',
    '#F25427'
  ]

  const profits_color = [
    '#F33128',
    '#A71E4A',
    '#7D3696'
  ]

  React.useEffect(() => {
    const getData = async () => {
      try {
        const response = await weeklyStatistics();
        const data = response.data;
        const final = await femininity();
        const masc = await masculinity();
        const userExRes = await userExperience();
        const reservationRes = await reservation();
        const salesRes = await sales();
        const profitsRes = await profits();
        const totalRes = await getTotal();
        setTotal(totalRes.data);
        setuserExperienceData(userExRes.data);
        setReservationData(reservationRes.data);
        setSalesData(salesRes.data);
        setprofitsData(profitsRes.data);
        setMasculinityData(masc.data.Masculinity);
        setFemininityData(final.data.Femininity);
        // Initialize arrays
        const foodData = [];
        const drinksData = [];
        const accessoriesData = [];
        const daysOfWeek = [];

        // Iterate over the response object
        for (const day in data) {
          if (data.hasOwnProperty(day)) {
            daysOfWeek.push(day);
            foodData.push(data[day].food);
            drinksData.push(data[day].drinks);
            accessoriesData.push(data[day].accessories);
          }
        }

        // Set state
        setPdata(foodData);
        setUdata(drinksData);
        setCdata(accessoriesData);
        setxLabels(daysOfWeek);
        setLoading(true);
      } catch (error) {
        setUdata([]); // Set empty array in case of error
        setPdata([]);
        setCdata([]);
        setxLabels([]);
      }
    };

    getData();
  }, []);
  if (!loading) {
    return (
      <div className="loading">
        <CircularProgress sx={{ width: "8rem", height: "8rem" }} />
      </div>
    );
  }
  return (
    <>
      <div className="homeContainer">
        <SaidBar />
        <div className="section scrolImpor">
          <div className="page2">
            <div className="cardSection2">
              <h1>Chart</h1>
              <div className="cercle">
                <h1>Masculinity index</h1>
                <div className="charItem">
                  <Stack
                    direction={{ xs: "column", md: "row" }}
                    spacing={{ xs: 1, md: 3 }}
                  >
                    <Gauge
                      width={300}
                      height={250}
                      value={masculinityData}
                      sx={(theme) => ({
                        [`& .${gaugeClasses.valueText}`]: {
                          display: "none",
                        },
                        [`& .${gaugeClasses.valueArc}`]: {
                          fill: blue[300],
                        },
                        [`& .${gaugeClasses.referenceArc}`]: {
                          fill: "rgb(242, 238, 238)",
                        },
                      })}
                      startAngle={-90}
                      endAngle={90}
                      innerRadius={90}
                      nrOfLevels={20}
                      percent={0.2} // value من 0 إلى 1
                      textColor="#000"
                    />
                  </Stack>
                </div>
                <div className="numbers">
                  <span className="number0">0</span>
                  <span className="number1">10</span>
                  <span className="number2">20</span>
                  <span className="number3">30</span>
                  <span className="number4">40</span>
                  <span className="number5">50</span>
                  <span className="number6">60</span>
                  <span className="number7">70</span>
                  <span className="number8">80</span>
                  <span className="number9">90</span>
                  <span className="number10">100</span>
                  <p className="overValue">{masculinityData}%</p>
                </div>
              </div>
              <div className="cercle">
                <h1>Femininity index</h1>
                <div className="charItem">
                  <Stack
                    direction={{ xs: "column", md: "row" }}
                    spacing={{ xs: 1, md: 3 }}
                  >
                    <Gauge
                      width={300}
                      height={250}
                      value={femininityData}
                      sx={(theme) => ({
                        [`& .${gaugeClasses.valueText}`]: {
                          display: "none",
                        },
                        [`& .${gaugeClasses.valueArc}`]: {
                          fill: "#f06292",
                        },
                        [`& .${gaugeClasses.referenceArc}`]: {
                          fill: "rgb(242, 238, 238)",
                        },
                      })}
                      startAngle={-90}
                      endAngle={90}
                      innerRadius={90}
                      nrOfLevels={20}
                      percent={0.2} // value من 0 إلى 1
                      textColor="#000"
                    />
                  </Stack>
                </div>
                <div className="numbers">
                  <span className="number0">0</span>
                  <span className="number1">10</span>
                  <span className="number2">20</span>
                  <span className="number3">30</span>
                  <span className="number4">40</span>
                  <span className="number5">50</span>
                  <span className="number6">60</span>
                  <span className="number7">70</span>
                  <span className="number8">80</span>
                  <span className="number9">90</span>
                  <span className="number10">100</span>
                  <p className="overValue">{femininityData}%</p>
                </div>
              </div>
              <div className="cercle">
                <h1>State table</h1>
                <BarChart
                  width={420}
                  height={250}
                  series={[
                    {
                      data: pData,
                      color: "#9575cd",
                      label: "food",
                      id: "pvId",
                      stack: "total",
                    },
                    {
                      data: uData,
                      label: "drinks",
                      color: "#64b5f6",
                      id: "uvId",
                      stack: "total",
                    },
                    {
                      data: cData,
                      color: "#81c784",
                      label: "accessories",
                      id: "mvId",
                      stack: "total",
                    },
                  ]}
                  sx={{ marginBottom: "30px" }}
                  xAxis={[{ data: xLabels, scaleType: "band" }]}
                />
              </div>
              <div className="cercle letIt">
                <h1>Application rating</h1>
                <div className="generalData tt">
                  <div>
                    <h2>OverAll</h2>
                    <h3>{total.average_rating}</h3>
                  </div>
                  <div>
                    <h2>Total Rating</h2>
                    <h3>{total.total_ratings}</h3>
                  </div>
                </div>
                <div className="ratingStar">
                  <Rating
                    name="text-feedback"
                    value={total.average_rating}
                    readOnly
                    size="large"
                    precision={0.5}
                    emptyIcon={
                      <StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />
                    }
                  />
                </div>
                <div className="slider">
                  <h1>Excellent</h1>
                  <div className="rateDiv">
                    <div
                      className="rateDivRate"
                      style={{ width: `${total[1]}%`, background: green[800] }}
                    ></div>
                  </div>
                </div>
                <div className="slider">
                  <h1>Good</h1>
                  <div className="rateDiv">
                    <div
                      className="rateDivRate"
                      style={{ width: `${total[2]}%`, background: green[500] }}
                    ></div>
                  </div>
                </div>
                <div className="slider">
                  <h1>Average</h1>
                  <div className="rateDiv">
                    <div
                      className="rateDivRate"
                      style={{ width: `${total[3]}%`, background: yellow[500] }}
                    ></div>
                  </div>
                </div>
                <div className="slider">
                  <h1>Poor</h1>
                  <div className="rateDiv">
                    <div
                      className="rateDivRate"
                      style={{ width: `${total[4]}%`, background: orange[500] }}
                    ></div>
                  </div>
                </div>
                <div className="slider">
                  <h1>Bad</h1>
                  <div className="rateDiv">
                    <div
                      className="rateDivRate"
                      style={{ width: `${total[5]}%`, background: red[500] }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="contentData ">
              <h1 className="padding">Digital</h1>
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
                <span className="item-name"> user experience</span>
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
                <div className="showContent2">
                  {userExperienceData.map((item, index) => {
                    return (
                      <div
                        key={index}
                        className="showItemPage2"
                        style={{ border: `8px solid ${item.color}` }}
                      >
                        <div
                          style={{ background: item.color }}
                          className="image"
                        >
                          <img src={item.icon} alt="" />
                        </div>
                        {Object.keys(item).map((key, idx) => {
                          // Skip rendering the icon key
                          if (key === "icon" || key === "color") return null;
                          return (
                            <div className="toShow" key={idx}>
                              <h2 style={{ color: item.color }}>{key}</h2>
                              <h1 style={{ color: item.color }}>{item[key]}</h1>
                            </div>
                          );
                        })}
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
                <span className="item-name"> reservation</span>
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
                <div className="showContent2">
                  {reservationData.map((item, index) => {
                    return (
                      <div
                        key={index}
                        className="showItemPage2"
                        style={{ border: `8px solid ${item.color}` }}
                      >
                        <div
                          style={{ background: item.color }}
                          className="image"
                        >
                          <img src={item.icon} alt="" />
                        </div>
                        {Object.keys(item).map((key, idx) => {
                          // Skip rendering the icon key
                          if (key === "icon" || key === "color") return null;
                          return (
                            <div className="toShow" key={idx}>
                              <h2 style={{ color: item.color }}>{key}</h2>
                              <h1 style={{ color: item.color }}>{item[key]}</h1>
                            </div>
                          );
                        })}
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
                <span className="item-name"> sales</span>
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
              {show[2] ? (
                <div className="showContent2">
                  {salesData.map((item, index) => {
                    return (
                      <div
                        key={index}
                        className="showItemPage2"
                        style={{ border: `8px solid ${item.color}` }}
                      >
                        <div
                          style={{ background: item.color }}
                          className="image"
                        >
                          <img src={item.icon} alt="" />
                        </div>
                        {Object.keys(item).map((key, idx) => {
                          // Skip rendering the icon key
                          if (key === "icon" || key === "color") return null;
                          return (
                            <div className="toShow" key={idx}>
                              <h2 style={{ color: item.color }}>{key}</h2>
                              <h1 style={{ color: item.color }}>{item[key]}</h1>
                            </div>
                          );
                        })}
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
                  newShow[3] = !newShow[3];
                  return newShow;
                  });
                }}
              >
                <span className="item-name"> profits</span>
                <span className="dots"></span>
                <span className="item-icon">
                  {show[3] ? (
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
              {show[3] ? (
                <div className="showContent2">
                  {profitsData.map((item, index) => {
                    if (profitsData.length - 1 == index) return null;
                    return (
                      <div
                        key={index}
                        className="showItemPage2"
                        style={{ border: `8px solid ${item.color}` }}
                      >
                        {Object.keys(item).map((key, idx) => {
                          // Skip rendering the icon key
                          if (key === "icon" || key === "color") return null;
                          return (
                            key != "total profits" && (
                              <div
                                className="toShow"
                                style={{ width: "100%" }}
                                key={idx}
                              >
                                <h2 style={{ color: item.color }}>{key}</h2>
                                <h1 style={{ color: item.color }}>
                                  {item[key]}
                                </h1>
                              </div>
                            )
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              ) : null}
              <hr style={{ marginTop: "50px" }} />
              <h1 className="final">
                <span>total profits</span>
                <span
                  style={{
                    color: profitsData[profitsData.length - 1].color,
                  }}
                >
                  {profitsData[profitsData.length - 1].total_profits}
                </span>
              </h1>

              <div className="downloadDiv">
                <a
                  className="download"
                  href="http://192.168.101.124:8000/api/admin/weekly-report"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default RatingPage;
