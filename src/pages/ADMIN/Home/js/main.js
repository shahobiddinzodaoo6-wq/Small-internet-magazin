import getUser from "./api.js";

getUser()







 let options = {
    series: [{
      name: "Sales",
      data: [40, 45, 50, 80, 60, 160, 360]
    }],
    chart: {
      height: 350,
      type: 'line',
      toolbar: { show: false }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'smooth',
      width: 3
    },
    grid: {
      borderColor: '#eee'
    },
    xaxis: {
      categories: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    },
    colors: ['#3b82f6']
  };

  let chart = new ApexCharts(
    document.querySelector("#chart"),
    options
  );

  chart.render();