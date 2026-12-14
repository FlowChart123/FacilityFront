var _searchServiceMapObject;



function sendLoationSearch(mk) {
  window.sendLoationSearchReference.zone.run(() => { window.sendLoationSearchReference.sendLoationSearch(mk); });
}


function InitializeSearchServie() {
  const map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: 40.749933, lng: -73.98633 },
    zoom: 13,
    mapTypeControl: false,
  });
  const card = document.getElementById("pac-card");
  const input = document.getElementById("pac-input");
  const biasInputElement = document.getElementById("use-location-bias");
  const strictBoundsInputElement = document.getElementById("use-strict-bounds");
  const options = {
    fields: ["formatted_address", "geometry", "name", "id", "address_components"],
    strictBounds: false,
  };



  map.controls[google.maps.ControlPosition.TOP_LEFT].push(card);
  input.onclick = function () {
    $('.pac-container').css('z-index', '99999999999999');
    $('.pac-container').css('position', 'absolute !important');

    const fullscreenElement = document.fullscreenElement ||
  document.webkitFullscreenElement ||
  document.mozFullScreenElement ||
  document.msFullscreenElement;

if (fullscreenElement) {
  fullscreenElement.appendChild($('.pac-container'));
} else {
  document.body.appendChild($('.pac-container'));
}

  }
  const autocomplete = new google.maps.places.Autocomplete(input, options);

  // Bind the map's bounds (viewport) property to the autocomplete object,
  // so that the autocomplete requests use the current map bounds for the
  // bounds option in the request.
  autocomplete.bindTo("bounds", map);

  const infowindow = new google.maps.InfoWindow();
  const infowindowContent = document.getElementById("infowindow-content");

  infowindow.setContent(infowindowContent);

  const marker = new google.maps.Marker({
    map,
    anchorPoint: new google.maps.Point(0, -29),
  });

  autocomplete.addListener("place_changed", () => {
    infowindow.close();
    marker.setVisible(false);
    //console.log(autocomplete);
    const place = autocomplete.getPlace();

    if (!place.geometry || !place.geometry.location) {
      // User entered the name of a Place that was not suggested and
      // pressed the Enter key, or the Place Details request failed.
      window.alert("Nenhuma entrada localizada para: '" + place.name + "'");
      return;
    }
    else {

      let tmpend={
        bairro:'',
        municipio:'',
        uf:'',
        pais:'',
        cep:'',
        numero:'',
        logradouro:'',
        lat:'',
        lon:'',
        formatted:''
      };
      tmpend.formatted=place.formatted_address;
      place.address_components.map(px => {
        //console.log(px.short_name, px.types[0]) 
        if (px.types[0] == 'sublocality_level_1') {
          tmpend.bairro = px.short_name;
        };
        if (px.types[0] == 'administrative_area_level_2') {
          tmpend.municipio = px.short_name;
        };
        if (px.types[0] == 'administrative_area_level_1') {
          tmpend.uf = px.short_name;
        };
        if (px.types[0] == 'country') {
          tmpend.pais = px.long_name;
        };
        if (px.types[0] == 'postal_code') {
          tmpend.cep = px.short_name;
        };
        if (px.types[0] == 'street_number') {
          tmpend.numero = px.short_name;
        };
        if (px.types[0] == 'route') {
          tmpend.logradouro = px.short_name;
        };
        tmpend.lat=place.geometry.location.lat();
        tmpend.lon=place.geometry.location.lng();
      });
      _searchServiceMapObject=tmpend;
      sendLoationSearch(tmpend);
      console.log(tmpend);
      //end block
    }


    // If the place has a geometry, then present it on a map.
    if (place.geometry.viewport) {
      map.fitBounds(place.geometry.viewport);
    } else {
      map.setCenter(place.geometry.location);
      map.setZoom(17);
    }

    marker.setPosition(place.geometry.location);
    marker.setVisible(true);
    infowindowContent.children["place-name"].textContent = place.name;
    infowindowContent.children["place-address"].textContent =
      place.formatted_address;


      infowindowContent.children["pais"].textContent = 'País: ' + _searchServiceMapObject.pais;
      infowindowContent.children["uf"].textContent = 'UF: ' + _searchServiceMapObject.uf;
      infowindowContent.children["municipio"].textContent = 'Município: ' + _searchServiceMapObject.municipio;
      infowindowContent.children["bairro"].textContent = 'Bairro: ' + _searchServiceMapObject.bairro;
      infowindowContent.children["logradouro"].textContent = 'Logradouro: ' + _searchServiceMapObject.logradouro;
      infowindowContent.children["numero"].textContent ='Número: ' + _searchServiceMapObject.numero;
      infowindowContent.children["cep"].textContent ='CEP: ' + _searchServiceMapObject.cep;
      infowindowContent.children["latitude"].textContent ='Latitude: ' + _searchServiceMapObject.lat;
      infowindowContent.children["longitude"].textContent = 'Longitude: ' + _searchServiceMapObject.lon;

    infowindow.open(map, marker);
  });

  // Sets a listener on a radio button to change the filter type on Places
  // Autocomplete.
  function setupClickListener(id, types) {
    const radioButton = document.getElementById(id);

    radioButton.addEventListener("click", () => {
      autocomplete.setTypes(types);
      input.value = "";
    });
  }

  setupClickListener("changetype-all", []);
  setupClickListener("changetype-address", ["address"]);
  setupClickListener("changetype-establishment", ["establishment"]);
  setupClickListener("changetype-geocode", ["geocode"]);
  setupClickListener("changetype-cities", ["(cities)"]);
  setupClickListener("changetype-regions", ["(regions)"]);  
  biasInputElement.addEventListener("change", () => {
    if (biasInputElement.checked) {
      autocomplete.bindTo("bounds", map);
    } else {
      // User wants to turn off location bias, so three things need to happen:
      // 1. Unbind from map
      // 2. Reset the bounds to whole world
      // 3. Uncheck the strict bounds checkbox UI (which also disables strict bounds)
      autocomplete.unbind("bounds");
      autocomplete.setBounds({ east: 180, west: -180, north: 90, south: -90 });
      strictBoundsInputElement.checked = biasInputElement.checked;
    }

    input.value = "";
  });
  strictBoundsInputElement.addEventListener("change", () => {
    autocomplete.setOptions({
      strictBounds: strictBoundsInputElement.checked,
    });
    if (strictBoundsInputElement.checked) {
      biasInputElement.checked = strictBoundsInputElement.checked;
      autocomplete.bindTo("bounds", map);
    }

    input.value = "";
  });
}
window.initSearchService = InitializeSearchServie;