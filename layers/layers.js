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
                title: '<img src="styles/legend/FNTZs_1.png" /> FNTZs'
            });

lyr_ESRIOcean_0.setVisible(true);lyr_FNTZs_1.setVisible(true);
var layersList = [lyr_ESRIOcean_0,lyr_FNTZs_1];
lyr_FNTZs_1.set('fieldAliases', {'fid': 'fid', 'Id_area': 'Id_area', 'Name': 'Name', 'Province': 'Province', 'gsa': 'gsa', 'closed': 'Status', 'period': 'period', 'fishing_ge': 'fishing_ge', });
lyr_FNTZs_1.set('fieldImages', {'fid': 'Hidden', 'Id_area': 'Hidden', 'Name': 'TextEdit', 'Province': 'Hidden', 'gsa': 'Hidden', 'closed': 'TextEdit', 'period': 'Hidden', 'fishing_ge': 'Hidden', });
lyr_FNTZs_1.set('fieldLabels', {'Name': 'inline label - visible with data', 'closed': 'inline label - visible with data', });
lyr_FNTZs_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});