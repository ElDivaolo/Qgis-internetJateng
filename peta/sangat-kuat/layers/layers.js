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
var format_SangatKuat_0 = new ol.format.GeoJSON();
var features_SangatKuat_0 = format_SangatKuat_0.readFeatures(json_SangatKuat_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SangatKuat_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_SangatKuat_0.addFeatures(features_SangatKuat_0);var lyr_SangatKuat_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_SangatKuat_0, 
                style: style_SangatKuat_0,
    title: 'Sangat Kuat<br />\
    <img src="styles/legend/SangatKuat_0_0.png" />  8 - 27 <br />\
    <img src="styles/legend/SangatKuat_0_1.png" />  27 - 59 <br />\
    <img src="styles/legend/SangatKuat_0_2.png" />  59 - 89 <br />\
    <img src="styles/legend/SangatKuat_0_3.png" />  89 - 126 <br />\
    <img src="styles/legend/SangatKuat_0_4.png" />  126 - 172 <br />'
        });

lyr_SangatKuat_0.setVisible(true);
var layersList = [baseLayer,lyr_SangatKuat_0];
lyr_SangatKuat_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'sinyal_jateng_2025_clean_kode': 'sinyal_jateng_2025_clean_kode', 'sinyal_jateng_2025_clean_nama_bps': 'sinyal_jateng_2025_clean_nama_bps', 'sinyal_jateng_2025_clean_sangat_kuat': 'sinyal_jateng_2025_clean_sangat_kuat', 'sinyal_jateng_2025_clean_kuat': 'sinyal_jateng_2025_clean_kuat', 'sinyal_jateng_2025_clean_lemah': 'sinyal_jateng_2025_clean_lemah', 'sinyal_jateng_2025_clean_tidak_ada': 'sinyal_jateng_2025_clean_tidak_ada', 'sinyal_jateng_2025_clean_jumlah': 'sinyal_jateng_2025_clean_jumlah', 'sinyal_jateng_2025_clean_pct_sangat_kuat': 'sinyal_jateng_2025_clean_pct_sangat_kuat', 'sinyal_jateng_2025_clean_pct_kuat': 'sinyal_jateng_2025_clean_pct_kuat', 'sinyal_jateng_2025_clean_pct_lemah': 'sinyal_jateng_2025_clean_pct_lemah', 'sinyal_jateng_2025_clean_pct_tidak_ada': 'sinyal_jateng_2025_clean_pct_tidak_ada', });
lyr_SangatKuat_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'sinyal_jateng_2025_clean_kode': 'TextEdit', 'sinyal_jateng_2025_clean_nama_bps': 'TextEdit', 'sinyal_jateng_2025_clean_sangat_kuat': 'TextEdit', 'sinyal_jateng_2025_clean_kuat': 'TextEdit', 'sinyal_jateng_2025_clean_lemah': 'TextEdit', 'sinyal_jateng_2025_clean_tidak_ada': 'TextEdit', 'sinyal_jateng_2025_clean_jumlah': 'TextEdit', 'sinyal_jateng_2025_clean_pct_sangat_kuat': 'TextEdit', 'sinyal_jateng_2025_clean_pct_kuat': 'TextEdit', 'sinyal_jateng_2025_clean_pct_lemah': 'TextEdit', 'sinyal_jateng_2025_clean_pct_tidak_ada': 'TextEdit', });
lyr_SangatKuat_0.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'sinyal_jateng_2025_clean_kode': 'no label', 'sinyal_jateng_2025_clean_nama_bps': 'no label', 'sinyal_jateng_2025_clean_sangat_kuat': 'no label', 'sinyal_jateng_2025_clean_kuat': 'no label', 'sinyal_jateng_2025_clean_lemah': 'no label', 'sinyal_jateng_2025_clean_tidak_ada': 'no label', 'sinyal_jateng_2025_clean_jumlah': 'no label', 'sinyal_jateng_2025_clean_pct_sangat_kuat': 'no label', 'sinyal_jateng_2025_clean_pct_kuat': 'no label', 'sinyal_jateng_2025_clean_pct_lemah': 'no label', 'sinyal_jateng_2025_clean_pct_tidak_ada': 'no label', });
lyr_SangatKuat_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});