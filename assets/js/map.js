var map = L.map('map', {
center: [-12.168040948259652, -76.91898036341482
    
],
zoom: 18,
minZoom: 10,
maxZoom: 20,

});

var basemapOSM = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
attribution: '&copy; <ahref="http://osm.org/copyright"> OpenStreetMap</a> contributor'
});
basemapOSM.addTo(map);

var googleStreets = L.tileLayer('http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
    maxZoom: 20,
    subdomains:['mt0','mt1','mt2','mt3']
});
googleStreets.addTo(map);

var googleHybrid = L.tileLayer('http://{s}.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}', {
    maxZoom: 20,
    subdomains:['mt0','mt1','mt2','mt3']
});
googleHybrid.addTo(map);

var googleSat = L.tileLayer('http://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
    maxZoom: 20,
    subdomains:['mt0','mt1','mt2','mt3']
});
googleSat.addTo(map);

var googleTerrain = L.tileLayer('http://{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}', {
    maxZoom: 20,
    subdomains:['mt0','mt1','mt2','mt3']
});
googleTerrain.addTo(map);


var colegios = L.tileLayer.wms("http://localhost:8080/geoserver/webgis_villa_maria_del_triunfo/wms?", {
layers: "webgis_villa_maria_del_triunfo:colegios", //gisweb:colegios
format: 'image/png', transparent: true, version: '1.1.1', attribution: "SENCICO"
});
colegios.addTo(map);

var comisaria = L.tileLayer.wms("http://localhost:8080/geoserver/webgis_villa_maria_del_triunfo/wms?", {
layers: "webgis_villa_maria_del_triunfo:comisaria", //gisweb:comisaaria
format: 'image/png', transparent: true, version: '1.1.1', attribution: "SENCICO"
});
comisaria.addTo(map);

var dental = L.tileLayer.wms("http://localhost:8080/geoserver/webgis_villa_maria_del_triunfo/wms?", {
layers: "webgis_villa_maria_del_triunfo:dental", //gisweb:dental
format: 'image/png', transparent: true, version: '1.1.1', attribution: "SENCICO"
});
dental.addTo(map);

var iglesia = L.tileLayer.wms("http://localhost:8080/geoserver/webgis_villa_maria_del_triunfo/wms?", {
layers: "webgis_villa_maria_del_triunfo:iglesia", //gisweb:iglesia
format: 'image/png', transparent: true, version: '1.1.1', attribution: "SENCICO"
});
iglesia.addTo(map);

var lavanderias = L.tileLayer.wms("http://localhost:8080/geoserver/webgis_villa_maria_del_triunfo/wms?", {
layers: "webgis_villa_maria_del_triunfo:lavanderias", //gisweb:farmacia
format: 'image/png', transparent: true, version: '1.1.1', attribution: "SENCICO"
});
lavanderias.addTo(map);

var mall = L.tileLayer.wms("http://localhost:8080/geoserver/webgis_villa_maria_del_triunfo/wms?", {
layers: "webgis_villa_maria_del_triunfo:mall", //gisweb:hoteles
format: 'image/png', transparent: true, version: '1.1.1', attribution: "SENCICO"
});
mall.addTo(map);

var mercados = L.tileLayer.wms("http://localhost:8080/geoserver/webgis_villa_maria_del_triunfo/wms?", {
layers: "webgis_villa_maria_del_triunfo:mercados", //gisweb:mercados
format: 'image/png', transparent: true, version: '1.1.1', attribution: "SENCICO"
});
mercados.addTo(map);



var baseMaps = { 
    "OSM": basemapOSM,
    "Streets": googleStreets,
    "Hybrid": googleHybrid,
    "Satellite": googleSat,
    "Terrain": googleTerrain
  

};

var overlayMaps = {
    "Colegios": colegios,
    "Comisarias": comisaria,
    "Dental": dental,
    "Iglesia": iglesia,
    "Lavandería": lavanderias,
    "Mall": mall,
    "Mercados": mercados,
   

};

L.control.layers(baseMaps, overlayMaps,{
position: 'topright', // 'topleft', 'bottomleft', 'bottomright' collapsed: false // true
}).addTo(map);


L.control.scale({
imperial: false
}).addTo(map);