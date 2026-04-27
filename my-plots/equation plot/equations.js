EQUATIONS = document.getElementById('equationsplot');

//nyatakan sebuah persamaan misalkan fungsi sin
var exp = "Math.sin(x)";

//bangkitkan data untuk evaluasi fungsi
var xValues = [];
var yValues = [];
for(var x = 0; x<=10; x+=0.1){
    yValues.push(eval(exp));
    xValues.push(x);
}

var data = [{
    x: xValues,
    y: yValues,
    mode: 'lines', //dapat diganti modenya markers
}];

    var layout = {title: "y = " + exp};
    var config = {responsive: true};

    Plotly.newPlot(EQUATIONS, data, layout, config);