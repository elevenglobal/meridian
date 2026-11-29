const comparison = document.getElementById('beeri-satellite');
const satelliteMap = comparison.querySelector('.infra-satellite-map');
const satelliteControls = comparison.querySelector('.infra-satellite-controls');
const satelliteStatus = comparison.querySelector('.infra-satellite-status');
const esriSdk = 'https://js.arcgis.com/4.34/';

async function loadBeeriImagery() {
  satelliteStatus.hidden = false;
  satelliteStatus.textContent = 'Loading satellite imagery…';

  const styles = document.createElement('link');
  styles.rel = 'stylesheet';
  styles.href = `${esriSdk}esri/themes/dark/main.css`;
  document.head.append(styles);

  await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${esriSdk}init.js`;
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });

  const [ArcGISMap, MapView, WebTileLayer] = await new Promise((resolve, reject) => {
    window.require(['esri/Map', 'esri/views/MapView', 'esri/layers/WebTileLayer'],
      (...modules) => resolve(modules), reject);
  });
  // These Wayback layer IDs identify map releases. The buttons use the source capture dates.
  const layers = [56102, 13192].map((release, index) => new WebTileLayer({
    urlTemplate: `https://wayback.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/WMTS/1.0.0/default028mm/MapServer/tile/${release}/{level}/{row}/{col}`,
    copyright: 'Esri, Vantor, Earthstar Geographics, and the GIS User Community',
    visible: index === 0
  }));
  satelliteMap.hidden = false;
  const view = new MapView({
    container: satelliteMap,
    map: new ArcGISMap({ layers }),
    spatialReference: { wkid: 3857 },
    center: [34.4889, 31.4237],
    zoom: 18,
    constraints: { rotationEnabled: false },
    navigation: { mouseWheelZoomEnabled: false, browserTouchPanEnabled: false },
    ui: { components: ['attribution'] }
  });
  await view.when();

  const buttons = Array.from(satelliteControls.querySelectorAll('button'));
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      layers.forEach((layer, layerIndex) => {
        layer.visible = layerIndex === index;
        buttons[layerIndex].setAttribute('aria-pressed', String(layer.visible));
      });
      satelliteMap.setAttribute('aria-label', `Western Be’eri satellite map, ${button.textContent}`);
    });
  });
  satelliteMap.setAttribute('aria-label', `Western Be’eri satellite map, ${buttons[0].textContent}`);
  satelliteStatus.hidden = true;
  satelliteControls.hidden = false;
}

function loadBeeriImageryOnOpen() {
  if (!comparison.open) return;
  comparison.removeEventListener('toggle', loadBeeriImageryOnOpen);
  loadBeeriImagery().catch(error => {
    console.error('Be’eri imagery could not load', error);
    satelliteMap.hidden = true;
    satelliteStatus.textContent = 'The inline satellite imagery is unavailable. The Esri comparison is linked below.';
  });
}

comparison.addEventListener('toggle', loadBeeriImageryOnOpen);
loadBeeriImageryOnOpen();
