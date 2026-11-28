var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM DE',
    'type': 'base',
    source: new ol.source.XYZ({
        url: 'http://tile.openstreetmap.de/tiles/osmde/{z}/{x}/{y}.png',
        attributions: [new ol.Attribution({html: '&copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors,<a href="http://creativecommons.org/licenses/by-sa/2.0/">CC-BY-SA</a>'})]
    })
})
]
});
var format_Kuat_0 = new ol.format.GeoJSON();
var features_Kuat_0 = format_Kuat_0.readFeatures(json_Kuat_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kuat_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Kuat_0.addFeatures(features_Kuat_0);var lyr_Kuat_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Kuat_0, 
                style: style_Kuat_0,
    title: 'Kuat<br />\
    <img src="styles/legend/Kuat_0_0.png" />  0 - 19 <br />\
    <img src="styles/legend/Kuat_0_1.png" />  19 - 74 <br />\
    <img src="styles/legend/Kuat_0_2.png" />  74 - 181 <br />\
    <img src="styles/legend/Kuat_0_3.png" />  181 - 303 <br />\
    <img src="styles/legend/Kuat_0_4.png" />  303 - 406 <br />'
        });

lyr_Kuat_0.setVisible(true);
var layersList = [baseLayer,lyr_Kuat_0];
lyr_Kuat_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'sinyal_jateng_2025_clean_kode': 'sinyal_jateng_2025_clean_kode', 'sinyal_jateng_2025_clean_nama_bps': 'sinyal_jateng_2025_clean_nama_bps', 'sinyal_jateng_2025_clean_sangat_kuat': 'sinyal_jateng_2025_clean_sangat_kuat', 'sinyal_jateng_2025_clean_kuat': 'sinyal_jateng_2025_clean_kuat', 'sinyal_jateng_2025_clean_lemah': 'sinyal_jateng_2025_clean_lemah', 'sinyal_jateng_2025_clean_tidak_ada': 'sinyal_jateng_2025_clean_tidak_ada', 'sinyal_jateng_2025_clean_jumlah': 'sinyal_jateng_2025_clean_jumlah', 'sinyal_jateng_2025_clean_pct_sangat_kuat': 'sinyal_jateng_2025_clean_pct_sangat_kuat', 'sinyal_jateng_2025_clean_pct_kuat': 'sinyal_jateng_2025_clean_pct_kuat', 'sinyal_jateng_2025_clean_pct_lemah': 'sinyal_jateng_2025_clean_pct_lemah', 'sinyal_jateng_2025_clean_pct_tidak_ada': 'sinyal_jateng_2025_clean_pct_tidak_ada', });
lyr_Kuat_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'sinyal_jateng_2025_clean_kode': 'TextEdit', 'sinyal_jateng_2025_clean_nama_bps': 'TextEdit', 'sinyal_jateng_2025_clean_sangat_kuat': 'TextEdit', 'sinyal_jateng_2025_clean_kuat': 'TextEdit', 'sinyal_jateng_2025_clean_lemah': 'TextEdit', 'sinyal_jateng_2025_clean_tidak_ada': 'TextEdit', 'sinyal_jateng_2025_clean_jumlah': 'TextEdit', 'sinyal_jateng_2025_clean_pct_sangat_kuat': 'TextEdit', 'sinyal_jateng_2025_clean_pct_kuat': 'TextEdit', 'sinyal_jateng_2025_clean_pct_lemah': 'TextEdit', 'sinyal_jateng_2025_clean_pct_tidak_ada': 'TextEdit', });
lyr_Kuat_0.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'sinyal_jateng_2025_clean_kode': 'no label', 'sinyal_jateng_2025_clean_nama_bps': 'no label', 'sinyal_jateng_2025_clean_sangat_kuat': 'no label', 'sinyal_jateng_2025_clean_kuat': 'no label', 'sinyal_jateng_2025_clean_lemah': 'no label', 'sinyal_jateng_2025_clean_tidak_ada': 'no label', 'sinyal_jateng_2025_clean_jumlah': 'no label', 'sinyal_jateng_2025_clean_pct_sangat_kuat': 'no label', 'sinyal_jateng_2025_clean_pct_kuat': 'no label', 'sinyal_jateng_2025_clean_pct_lemah': 'no label', 'sinyal_jateng_2025_clean_pct_tidak_ada': 'no label', });
lyr_Kuat_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});