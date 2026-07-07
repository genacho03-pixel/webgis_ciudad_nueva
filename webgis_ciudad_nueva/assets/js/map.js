var map = L.map('map', {
center: [-17.984856763370342, -70.23327198159099],
zoom: 18,
minZoom: 5,
maxZoom: 20,
});
var basemapOSM = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
attribution: '&copy; <a href="http://osm.org/copyright"> OpenStreetMap</a> contributor'
});
basemapOSM.addTo(map);

var topo = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
    maxZoom: 22,
    attribution: '&copy; OpenTopoMap'
});
topo.addTo(map);


var esriTopo = L.tileLayer(
'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',{
    maxZoom:22,
    attribution:'Tiles © Esri'
});
esriTopo.addTo(map);


var googleStreets = L.tileLayer('http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',{ maxZoom: 20, subdomains: ['mt0', 'mt1', 'mt2','mt3'] });
googleStreets.addTo(map);


var esriStreet = L.tileLayer(
'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',{
    maxZoom:22,
    attribution:'Tiles © Esri'
});
esriStreet.addTo(map);


var googleSat = L.tileLayer('http://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',{ maxZoom: 20,
subdomains: ['mt0', 'mt1', 'mt2','mt3'] });
googleSat.addTo(map);


var esriSat = L.tileLayer(
'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{
    maxZoom: 22,
    attribution:'Tiles © Esri'
});
esriSat.addTo(map);


var googleTerrain = L.tileLayer('http://{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}',{ maxZoom: 20, subdomains: ['mt0', 'mt1', 'mt2', 'mt3'] });
googleTerrain.addTo(map); 


var terrain = L.tileLayer(
'https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}',{
    maxZoom:22,
    attribution:'Tiles © Esri'
});
terrain.addTo(map); 


var googleHybrid = L.tileLayer('http://{s}.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}',{ maxZoom: 20, subdomains: ['mt0','mt1','mt2','mt3'] });
googleHybrid.addTo(map);


var positron = L.tileLayer(
'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',{
    maxZoom:22,
    attribution:'© CARTO'
});
positron.addTo(map);

var dark = L.tileLayer(
'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',{
    maxZoom:22,
    attribution:'© CARTO'
});
dark.addTo(map);

var voyager = L.tileLayer(
'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',{
    maxZoom:22,
    attribution:'© CARTO'
});
voyager.addTo(map);



// Marcador
        L.marker(
            [-17.984856763370342, -70.23327198159099],
            { draggable: true }
        ).addTo(map);

        var marker= L.marker([-17.984856763370342, -70.23327198159099], {dragable: true}).addTo(map);

        var circle = L.circle([-17.984856763370342, -70.23327198159099], {
    color: 'red',
    fillColor: 'rgb(21, 255, 0)',
    fillOpacity: 0.1,
    radius: 200
}).addTo(map);


var polygon = L.polygon([
    [-17.986193027024346, -70.23317220448106],
[-17.985404118561544, -70.23204948089553],
[-17.984584696081527, -70.23260396887038],
[-17.983791421758376, -70.23320886484298],
[-17.98417498340918, -70.2337862655441],
[-17.984571620148735, -70.23432700588326],
[-17.985360532356673, -70.23374960518217]

]).addTo(map);

marker.bindPopup("<b>Bienvenido al Sector E!</b><br>Ubicacion del Sector E.").openPopup();
circle.bindPopup("Area de Influencia del Sector E");
polygon.bindPopup("Perimetro del Sector E");


var ortomosaicociudadnueva = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:ortomosaico", //gisweb:ortomosaico de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
ortomosaicociudadnueva.addTo(map);





var detalles = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:buzones", //gisweb:detalles de Ciudad Nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
detalles.addTo(map);

var poligono = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:distrito_ciudad_nueva", //gisweb:poligono de Ciudad Nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
poligono.addTo(map);

var lotizacion = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:estructuras3", //gisweb:lotizacion de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
lotizacion.addTo(map);

var tiendas = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_abarrotes", //gisweb:tiendas de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
tiendas.addTo(map);

var bancos = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_bancos", //gisweb:bancos de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
bancos.addTo(map);


var bomberos = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_bomberos", //gisweb:bomberos de Ciudad Nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
bomberos.addTo(map);

var cajeros = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_cajeros", //gisweb:cajeros de Ciudad Nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
cajeros.addTo(map);

var centrosdeportivos = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_canchas", //gisweb:canchas de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
centrosdeportivos.addTo(map);

var centrossalud = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_clinicas", //gisweb:centro salud de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
centrossalud.addTo(map);

var colegios = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_colegios", //gisweb:colegios de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
colegios.addTo(map);

var comidarapida = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_comida_rapida", //gisweb:comida al paso de Ciudad Nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
comidarapida.addTo(map);

var comisarias = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_comisarias", //gisweb:comisarias de Ciudad Nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
comisarias.addTo(map);

var dentistas = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_dentistas", //gisweb:dentistas de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
dentistas.addTo(map);

var estadio = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_estadio", //gisweb:estadio de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
estadio.addTo(map);

var estatuas = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_estatuas", //gisweb:estatuas de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
estatuas.addTo(map);


var farmacias = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_farmacias", //gisweb:farmacias de Ciudad Nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
farmacias.addTo(map);

var grifos = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_grifos", //gisweb:grifos de Ciudad Nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
grifos.addTo(map);

var hoteles = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_hoteles", //gisweb:hoteles de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
hoteles.addTo(map);

var malls = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_malls", //gisweb:malls salud de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
malls.addTo(map);

var tallermecanico = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_mecanico", //gisweb:taller de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
tallermecanico.addTo(map);




var mercados = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_mercados", //gisweb:mercados de Ciudad Nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
mercados.addTo(map);

var muni = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_munis", //gisweb:poligono de Ciudad Nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
muni.addTo(map);

var parques = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_parques1", //gisweb:lotizacion de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
parques.addTo(map);

var plazamayor = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_plaza_mayor", //gisweb:tiendas de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
plazamayor.addTo(map);

var resaurantes = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_restaurantes", //gisweb:bancos de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
resaurantes.addTo(map);


var tiendas = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:interseccion_tiendas", //gisweb:bomberos de Ciudad Nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
tiendas.addTo(map);

var jardin = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:jardin", //gisweb:cajeros de Ciudad Nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
jardin.addTo(map);

var poligonal = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "	webgis_ciudad_nueva:poligonal", //gisweb:canchas de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
poligonal.addTo(map);

var rampas = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:rampas1", //gisweb:centro salud de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
rampas.addTo(map);

var vias = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:union_vias", //gisweb:colegios de ciudad nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
vias.addTo(map);

var veredas = L.tileLayer.wms("http://192.168.234.1:8080/geoserver/webgis_ciudad_nueva/wms?", {
layers: "webgis_ciudad_nueva:veredas2", //gisweb:comida al paso de Ciudad Nueva
format: 'image/png',
transparent: true,
version: '1.1.1',
attribution: "SENCICO"
});
veredas.addTo(map);




var baseMaps = {
"OSM": basemapOSM,
"Topo": topo,
"Esri Topo": esriTopo,
"Streets": googleStreets,
"Esri Street": esriStreet,
"Satelite": googleSat,
"Esri Satelite": esriSat,
"Terrain": googleTerrain,
"Esri Terrain": terrain,
"Hibrido": googleHybrid,
"Mapa Claro": positron,
"Mapa Oscuro": dark,
"Voyager": voyager
};
var overlayMaps = {
"Ortofoto del Sector E": ortomosaicociudadnueva,   
"Detalles": detalles,
    "Poligono": poligono,
    "Lotizacion": lotizacion,
    "Tiendas": tiendas,
    "Bancos": bancos,
    "Bomberos": bomberos,
    "Cajeros Automáticos": cajeros,
    "Centros Deportivos": centrosdeportivos,
    "Centros de Salud": centrossalud,
    "Colegios": colegios,
    "Comidas Rapidas": comidarapida,
    "Comisarias": comisarias,
    "Dentistas": dentistas,
    "Estadio": estadio,
    "Estatuas": estatuas,
    "Farmacias": farmacias,
    "Grifos": grifos,
    "Hoteles": hoteles,
    "Centros Comerciales": malls,
    "Talleres Mecanicos": tallermecanico,
    "Mercados": mercados,
    "Municipalidad": muni,
    "Parques": parques,
    "Plaza Principal": plazamayor,
    "Restaurantes": resaurantes,
    "Tiendas": tiendas,
    "Areas Verdes": jardin,
    "Poligonal": poligonal,
    "Rampas": rampas,
    "Vias": vias,
    "Veredas": veredas
};
L.control.layers(baseMaps, overlayMaps,{
position: 'topright', // 'topleft', 'bottomleft', 'bottomright'
collapsed: false // true
}).addTo(map);

L.control.scale({
imperial: false
}).addTo(map);

