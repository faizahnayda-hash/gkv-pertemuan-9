LINESCATTER = document.getElementById('line-scatter');
//Data pada plot untuk absis-x dan ordinat-y
var data = [{
    x: [50,60,70,80,90,100,110,120,130,140,150],
    y: [7,8,8,9,9,9,10,11,14,14,15],
    mode: 'lines', //dapat diganti modenya markers
    type: 'scatter'
}];

    var layout = {font: {size: 18}};
    var config = {responsive: true};

    Plotly.newPlot(LINESCATTER, data, layout, config);