var _searchmapObject;
function initAutocomplete() {
  const map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: -33.8688, lng: 151.2195 },
    zoom: 13,
    mapTypeId: "roadmap",
  });
  // Create the search box and link it to the UI element.
  const input = document.getElementById("pac-input");


  const searchBox = new google.maps.places.SearchBox(input);

  input.onclick = function () {
    $('.pac-container').css('z-index', '99999999999999');
    $('.pac-container').css('position', 'absolute !important');
  }
  //map.controls[google.maps.ControlPosition.TOP_LEFT].push(input);
  // Bias the SearchBox results towards current map's viewport.
  map.addListener("bounds_changed", () => {
    searchBox.setBounds(map.getBounds());
  });

  let markers = [];

  // Listen for the event fired when the user selects a prediction and retrieve
  // more details for that place.
  searchBox.addListener("places_changed", () => {
    const places = searchBox.getPlaces();

    if (places.length == 0) {
      return;
    }
    else {
      _searchmapObject = places;
    }

    // Clear out the old markers.
    markers.forEach((marker) => {
      marker.setMap(null);
    });
    markers = [];

    // For each place, get the icon, name and location.
    const bounds = new google.maps.LatLngBounds();

    places.forEach((place) => {
      if (!place.geometry || !place.geometry.location) {
        console.log("Endereço retornado não contémn nenhuma geometria");
        return;
      }

      const icon = {
        url: place.icon,
        size: new google.maps.Size(71, 71),
        origin: new google.maps.Point(0, 0),
        anchor: new google.maps.Point(17, 34),
        scaledSize: new google.maps.Size(25, 25),
      };

      // Create a marker for each place.

      let handleEvent = function (event) {
        console.log(event.latLng.lat());
        console.log(event.latLng.lng());
      }

      let nm = new google.maps.Marker({
        map,
        icon,
        title: place.name,
        position: place.geometry.location,
      });
      nm.setDraggable(true);
      nm.addListener('drag', handleEvent);
      nm.addListener('dragend', handleEvent);

      markers.push(nm
      );

      if (place.geometry.viewport) {
        // Only geocodes have viewport.
        bounds.union(place.geometry.viewport);
      } else {
        bounds.extend(place.geometry.location);
      }
    });
    map.fitBounds(bounds);
  });
}

window.initAutocomplete = initAutocomplete;






//**************************************** */
//PARA O AUTOCOMPLETE DO ENDEREÇO NORMALIZADOR

function setUpperLocation() {
  $('.pac-container').css('position','absolute');
  $('.pac-container').css('z-index','999999999');
}

function NormalizadorAutoComplete() {  
  // 1. Captura o elemento input
  const input = document.getElementById('addressInput');

  // 2. Configura as opções (Restrição para o Brasil)
  const options = {
    componentRestrictions: { country: "br" },
    fields: ["address_components", "geometry", "formatted_address"],
    types: ["address"] // Sugere apenas endereços específicos
  };

  // 3. Inicializa o Autocomplete
  const autocomplete = new google.maps.places.Autocomplete(input, options);

  // 4. Escuta o evento de seleção do usuário
  autocomplete.addListener("place_changed", () => {
    const place = autocomplete.getPlace();

    if (!place.geometry || !place.geometry.location) {
      window.alert("Nenhum detalhe disponível para o input: '" + place.name + "'");
      return;
    }

    // Exibe os dados no console

    window.enderecamento.zone.run(() => { window.enderecamento.corrigirEndereco(place.formatted_address) });

    console.log("Endereço Completo:", place.formatted_address);
    console.log("Latitude:", place.geometry.location.lat());
    console.log("Longitude:", place.geometry.location.lng());
  });
}
