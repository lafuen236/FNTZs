var wms_layers = [];


        var lyr_ESRIOcean_0 = new ol.layer.Tile({
            'title': 'ESRI Ocean',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_FNTZs_1 = new ol.format.GeoJSON();
var features_FNTZs_1 = format_FNTZs_1.readFeatures(json_FNTZs_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FNTZs_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FNTZs_1.addFeatures(features_FNTZs_1);
var lyr_FNTZs_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FNTZs_1, 
                style: style_FNTZs_1,
                popuplayertitle: 'FNTZs',
                interactive: true,
    title: 'FNTZs<br />\
    <img src="styles/legend/FNTZs_1_0.png" /> Área Barques, la Ràpita<br />\
    <img src="styles/legend/FNTZs_1_1.png" /> Área bol del port de Barcelona<br />\
    <img src="styles/legend/FNTZs_1_2.png" /> Área cigala de Barcelona<br />\
    <img src="styles/legend/FNTZs_1_3.png" /> Área cigala de Palamós<br />\
    <img src="styles/legend/FNTZs_1_4.png" /> Área cigala de Vilanova<br />\
    <img src="styles/legend/FNTZs_1_5.png" /> Área de interés pesquero para la merluza de Roses<br />\
    <img src="styles/legend/FNTZs_1_6.png" /> Área de interés pesquero Roses - Palamós<br />\
    <img src="styles/legend/FNTZs_1_7.png" /> Área de repoblación Blanes - Palamós<br />\
    <img src="styles/legend/FNTZs_1_8.png" /> Área les Moletes<br />\
    <img src="styles/legend/FNTZs_1_9.png" /> Área merluza de Barcelona<br />\
    <img src="styles/legend/FNTZs_1_10.png" /> Área merluza de Vilanova<br />\
    <img src="styles/legend/FNTZs_1_11.png" /> Área Tarragona<br />\
    <img src="styles/legend/FNTZs_1_12.png" /> Bol de terra a vapor de Palamós<br />\
    <img src="styles/legend/FNTZs_1_13.png" /> Bol de Tossa<br />\
    <img src="styles/legend/FNTZs_1_14.png" /> Núcleo mar d\'Enterra<br />\
    <img src="styles/legend/FNTZs_1_15.png" /> Roca dels Feliu<br />\
    <img src="styles/legend/FNTZs_1_16.png" /> Veda permanente de Castelló<br />\
    <img src="styles/legend/FNTZs_1_17.png" /> Zona Bol de les bruixes de Blanes<br />\
    <img src="styles/legend/FNTZs_1_18.png" /> Zona Cambrils<br />\
    <img src="styles/legend/FNTZs_1_19.png" /> Zona de exclusión de Sant Carles de la Ràpita<br />\
    <img src="styles/legend/FNTZs_1_20.png" /> Zona fora, la Ràpita<br />\
    <img src="styles/legend/FNTZs_1_21.png" /> Zona l\'Ametlla<br />\
    <img src="styles/legend/FNTZs_1_22.png" /> Zona merluza de Arenys<br />' });

lyr_ESRIOcean_0.setVisible(true);lyr_FNTZs_1.setVisible(true);
var layersList = [lyr_ESRIOcean_0,lyr_FNTZs_1];
lyr_FNTZs_1.set('fieldAliases', {'fid': 'fid', 'tid': 'tid', 'Id_area': 'Id_area', 'Name': 'Name', 'Province': 'Province', 'gsa': 'gsa', 'closed': 'closed', 'period': 'period', 'fishing_ge': 'fishing_ge', 'ClosingDate': 'ClosingDate', 'OpeningDate': 'OpeningDate', 'ClosingDate2': 'ClosingDate2', 'OpeningDate2': 'OpeningDate2', 'id_order_lat': 'id_order_lat', 'short_name': 'short_name', });
lyr_FNTZs_1.set('fieldImages', {'fid': 'Hidden', 'tid': 'Hidden', 'Id_area': 'Hidden', 'Name': 'TextEdit', 'Province': 'TextEdit', 'gsa': 'Hidden', 'closed': 'TextEdit', 'period': 'Hidden', 'fishing_ge': 'Hidden', 'ClosingDate': 'DateTime', 'OpeningDate': 'DateTime', 'ClosingDate2': 'DateTime', 'OpeningDate2': 'DateTime', 'id_order_lat': 'Hidden', 'short_name': 'Hidden', });
lyr_FNTZs_1.set('fieldLabels', {'Name': 'inline label - visible with data', 'Province': 'inline label - visible with data', 'closed': 'inline label - visible with data', 'ClosingDate': 'hidden field', 'OpeningDate': 'hidden field', 'ClosingDate2': 'hidden field', 'OpeningDate2': 'hidden field', });
lyr_FNTZs_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});