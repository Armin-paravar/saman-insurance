// chart
const chartOptions = {
  chart: {
    fontFamily: "IRANSansX",
    toolbar: {
      show: true,
      offsetX: 0,
      offsetY: 0,
      tools: {
        download: false,
        selection: false,
        zoom: false,
        zoomin: true,
        zoomout: true,
        pan: false,
        reset: false,
        customIcons: [],
      },
    },
    type: "area",
    height: 350,
    animations: {
      enabled: true,
      easing: "easeinout",
      speed: 800,
      animateGradually: {
        enabled: true,
        delay: 150,
      },
      dynamicAnimation: {
        enabled: true,
        speed: 350,
      },
    },

    background: "transparent",
  },

  colors: ["#4a00e0", "#8e2de2"],
  fill: {
    type: "gradient",
    gradient: {
      shadeIntensity: 1,
      opacityFrom: 0.7,
      opacityTo: 0.9,
      stops: [0, 90, 100],
    },
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    curve: "smooth",
    width: 3,
  },
  xaxis: {
    categories: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    labels: {
      style: {
        colors: "#b3b3b3",
      },
    },
  },
  yaxis: {
    labels: {
      style: {
        colors: "#b3b3b3",
      },
    },
  },
  tooltip: {
    theme: "dark",
  },
  grid: {
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
};

const salesChart = new ApexCharts(document.querySelector("#salesChart"), {
  ...chartOptions,
  series: [
    {
      name: "Sales",
      data: [30, 40, 35, 50, 49, 60, 70, 91, 125, 150, 210, 190],
    },
  ],
});
salesChart.render();

//
//
//
//
//
//
//
//
//
//
// chart2
//
//
//
//
//
//
//
//
//
//
const trafficSourcesChart = new ApexCharts(
  document.querySelector("#trafficSourcesChart"),
  {
    ...chartOptions,
    chart: {
      ...chartOptions.chart,
      type: "pie",
      foreColor: "#808080",
      height: 330,
    },
    fill: {
      colors: ["#4a00e0", "#8e2de2", "#87A2FF"],
    },
    dataLabels: {
      enabled: true,
    },
    labels: ["لورم", "Organic Search", "Paid Search"],

    series: [30, 40, 15],
  }
);
trafficSourcesChart.render();
//
//
//
//
//
//
//
//
//
//
// chart3
//
//
//
//
//
//
//
//
//
//
var options = {
  series: [
    {
      data: [31, 40, 28, 51, 42, 109, 100],
    },
    {
      data: [11, 32, 45, 32, 34, 52, 41],
    },
  ],

  chart: {
    height: 330,
    foreColor: "#808080",
    ...chartOptions.chart,
  },

  dataLabels: {
    enabled: false,
  },
  stroke: {
    curve: "smooth",
  },
  yaxis: {
    labels: {
      style: {
        colors: "#b3b3b3",
      },
    },
  },
  fill: {
    colors: ["#4a00e0", "#024CAA"],
  },

  xaxis: {
    type: "datetime",
    categories: [
      "2018-09-19T00:00:00.000Z",
      "2018-09-19T01:30:00.000Z",
      "2018-09-19T02:30:00.000Z",
      "2018-09-19T03:30:00.000Z",
      "2018-09-19T04:30:00.000Z",
      "2018-09-19T05:30:00.000Z",
      "2018-09-19T06:30:00.000Z",
    ],
    labels: {
      style: {
        colors: "#b3b3b3",
      },
    },
  },
  tooltip: {
    x: {
      format: "dd/MM/yy HH:mm",
    },
    theme: "dark",
  },
};

var chart = new ApexCharts(document.querySelector("#SplineChart"), options);
chart.render();
