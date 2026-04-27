MAPS = document.getElementById('mapsplot');

var url = "https://docs.mapbox.com/mapbox-gl-js/assets/earthquakes.geojson";

Plotly.d3.json(url, (err, raw) => {
    var lon = raw.features.map(f => f.geometry.coordinates[0]);
    var lat = raw.features.map(f => f.geometry.coordinates[1]);
    
    var data = [
        { type: "scattermapbox", lon: lon, lat:lat, hoverinfo: "lon+lat"}
    ];

    var layout = {
        mapbox: {style: "dark", zoom: 3.8, center: {lon: 120, lat: 1}},
        margin: { t: 0, b: 0}
    };

    var config = {
        mapboxAccessToken: "ISIKAN DENGAN AKSES TOKEN",
        responsive: true
    };

     Plotly.newPlot(MAPS, data, layout, config);
});
