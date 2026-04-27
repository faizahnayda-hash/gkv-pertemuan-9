BUBBLE = document.getElementById('bubble');
//Data pada plot untuk absis-x dan ordinat-y
var data = [{
    x: [0,1,2,3,4,5],
    y: [0,1,15,20,30,40],
    mode: 'markers', //dapat diganti modenya markers
    marker: {
        color: ['red', 'black', 'blue', 'grey', 'red'],
        size: [50,100,150,50,50,150]
    }
}];

    var layout = {font: {size: 18}};
    var config = {responsive: true};

    Plotly.newPlot(BUBBLE, data, layout, config);