// const Chart = require('chart.js/auto');
(async function () {
    const data = [
        { year: 2010, count: 10 },
        { year: 2011, count: 20 },
        { year: 2012, count: 15 },
        { year: 2013, count: 25 },
        { year: 2014, count: 22 },
        { year: 2015, count: 30 },
        { year: 2016, count: 28 },
    ];
    const canvas = document.getElementById('acquisitions')
    // console.log(canvas)
    new Chart(
        canvas,
        {
            type: 'line',
            data: {
                labels: data.map(row => row.year),
                datasets: [
                    {
                        label: 'Acquisitions',
                        data: data.map(row => row.count)
                    }
                ]
            }
        }
    );
})();

const dataSelect = document.querySelector("form#data-select select")
dataSelect.addEventListener("change", function (e) {
    console.log(e.target.value)
})