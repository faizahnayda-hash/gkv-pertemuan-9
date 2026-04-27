PIE = document.getElementById('pieplot');
//Data pada plot untuk absis-x dan ordinat-y
var data = [{
    labes: ['High Distinction', 'Distinction', 'Credit', 'Pass', 'Fail'],
    values: [10, 40, 25, 25, 0],
    type: 'pie'
}];

    var layout = {font: {size: 18}};
    var config = {responsive: true};

    Plotly.newPlot(PIE, data, layout, config);