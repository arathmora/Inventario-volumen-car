var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_InventarioVolumenCar_1 = new ol.format.GeoJSON();
var features_InventarioVolumenCar_1 = format_InventarioVolumenCar_1.readFeatures(json_InventarioVolumenCar_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InventarioVolumenCar_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InventarioVolumenCar_1.addFeatures(features_InventarioVolumenCar_1);
var lyr_InventarioVolumenCar_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InventarioVolumenCar_1, 
                style: style_InventarioVolumenCar_1,
                popuplayertitle: 'Inventario-Volumen-Car',
                interactive: true,
    title: 'Inventario-Volumen-Car<br />\
    <img src="styles/legend/InventarioVolumenCar_1_0.png" /> 0.002 - 0.078<br />\
    <img src="styles/legend/InventarioVolumenCar_1_1.png" /> 0.078 - 0.245<br />\
    <img src="styles/legend/InventarioVolumenCar_1_2.png" /> 0.245 - 0.54<br />\
    <img src="styles/legend/InventarioVolumenCar_1_3.png" /> 0.54 - 5.521<br />\
    <img src="styles/legend/InventarioVolumenCar_1_4.png" /> 5.521 - 163.053<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_InventarioVolumenCar_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_InventarioVolumenCar_1];
lyr_InventarioVolumenCar_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', 'layer': 'layer', 'path': 'path', });
lyr_InventarioVolumenCar_1.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', 'layer': '', 'path': '', });
lyr_InventarioVolumenCar_1.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_InventarioVolumenCar_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});