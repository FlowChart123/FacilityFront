var window_map2 = null;
var last_marker_opened2 = null;
var local_markers = [];
var __enderecoMotorista = null;

// area: "São Paulo"
// distrito: "Embu das Artes"
// enderecoServicoId: null
// formattedAddress: "R. Ursa Menor, 46 - casa 46 - Jardim do Colegio, Embu das Artes - SP, 06814-540, Brazil"
// latitude : -23.6554875
// longitude: -46.8211492
// postalCode: "06814-540"

function showMaker2() {
    //console.log(last_marker_opened2);
    window.referenceDinamico2.zone.run(() => { window.referenceDinamico2.SelectMarker(last_marker_opened2); });
}

var blockdocs2 = [];
function removeMarker2(id) {
    let mk = null;
    local_markers.map(px => {
        if (px.id == id) mk = px;
    });
    if (mk != null) {
        window.referenceDinamico1.zone.run(() => { window.referenceDinamico1.DeleteDestinatario(mk); });
    }
}



function releasePlay2() {
    window.cursingReference.zone.run(() => { window.cursingReference.releasePlay2(); });
}



var directionsProcessed2 = [];
var _lastzIndex2 = -1;
var _directs2 = [
];



MapaDinamicoUpdateChannel = new BroadcastChannel('MapaUpdate');
MapaDinamicoUpdateChannel.onmessage = async (event) => {
    if (event.data.message = 'add') {
        var route = event.data.id;
        indcolor = 0;
        _lastzIndex2 = -1;
        _directs2 = [];
        directionsProcessed2.map(px => {
            px.clearMap();
        });

        directionsProcessed2 = [];
        route.map(p => {
            _directs2.push(
                { id: p, color: CSS_COLOR_NAMES[indcolor] }
            )
            indcolor++;
        })

        //window.localStorage.setItem('locations', JSON.stringify(_directs2));

        if (route.length == 0) {
            directionsProcessed2.map(ox => {
                ox.clearMap();
            })
            //directionsProcessed2=[];
        }
        else {
            //todo
        }
    }
};


async function SetDirections2(objDest, colored, zindexPath) {

    const { Map, InfoWindow } = await google.maps.importLibrary("maps");
    const { AdvancedMarkerElement, PinElement } = await google.maps.importLibrary(
        "marker",
    );


    const infoWindow = new InfoWindow();
    const myPromise = new Promise((resolveMain, rejectMain) => {

        let data = objDest;
        var service = new google.maps.DirectionsService;

        var vexAddress = { lat: -23.4096138, lng: -46.8359744, name: 'Vex Logística' };
        var motoAddress = null;
        if (__enderecoMotorista != null) {
            motoAddress = { lat: __enderecoMotorista.latitude, lng: __enderecoMotorista.longitude, name: __enderecoMotorista.formattedAddress };
        }

        var origin = vexAddress;
        let stations = [
        ];


        let chegada = {
            tipo: 'Endereco Empresa',
            coords: vexAddress,
        }

        // DEFINIÇÃO DO TIPO DE CHEGADA
        // if (data.romaneio.romaneioCarga && data.romaneio.romaneioCarga.tipoChegadaRota) {
        //     try {
        //         let tipo_chegada ='Endereco Empresa'; data.romaneio.romaneioCarga.tipoChegadaRota.descricao;
        //         chegada.tipo = tipo_chegada;
        //         if (tipo_chegada == 'Endereco Empresa') {
        //             chegada.tipo = 'Endereco Empresa';
        //             chegada.coords = { lat: vexAddress.lat, lng: vexAddress.lng, name: 'Vex Logística' };
        //         }
        //         else if (tipo_chegada == 'Endereco Motorista') {
        //             try {
        //                 if (data.romaneio.romaneioCarga.veiculo && data.romaneio.romaneioCarga.veiculo.motorista) {
        //                     let item = data.romaneio.romaneioCarga.veiculo.motorista.pessoa.pessoaEnderecos[0].endereco;
        //                     chegada.descricao = item.enderecoDocumento + ', ' + item.numero + ' - ' + item.nomeBairro + ' - ' + item.nomeMunicipio + ' - ' + item.uf;
        //                     chegada.coords = { lat: item.latitude, lng: item.longitude, name: 'Endereco Motorista' };
        //                 }
        //             }
        //             catch (e) { console.log('error', e); }
        //         }
        //     }
        //     catch (e) {

        //     }
        // }                


        data.rotas.map(px => {
            let docs = px.romaneioDocumentos;
            stations.push({
                lat: px.location.latitude, lng: px.location.longitude, name: px.location.formattedAddress, documentos: docs, destinatarioId: px.destinatarioId
            })
        })



        stations = stations.slice(0, 25);

        // Zoom e centralização do mapa automaticamente por estações (cada estação estará na área visível do mapa)
        var lngs = stations.map(function (station) { return station.lng; });
        var lats = stations.map(function (station) { return station.lat; });


        mapaAuxiliar.fitBounds({
            west: Math.min.apply(null, lngs),
            east: Math.max.apply(null, lngs),
            north: Math.min.apply(null, lats),
            south: Math.max.apply(null, lats),
        });


        var setMarkerCapabilities2 = function (mk) {
            mk.addListener('click', ({ domEvent, latLng }) => {
                const { target } = domEvent;
                infoWindow.close();
                infoWindow.open(mk.map, mk);
                var inicio = local_markers[0].position;
                var fim = mk.position;


                last_marker_opened2 = mk;
                let stringContent = '';
                if (mk.title.toString().indexOf('Vex') > -1 || mk.title.toString().indexOf('Motorista') > -1) {
                    stringContent = "<div>" + mk.title + ' (' + mk.calculos + ")";
                }
                else {

                    let n = '';
                    if (mk.documentos) n = findVal(mk.documentos, 'destinatario').nome;

                    stringContent = "<div>" + n + '<br/>' + mk.title + ' (' + mk.calculos + ")"

                        + " <br/> "

                        + "<button style='background-color: steelblue;color: white;float: right;border: none;height: 30px;border-radius: 4px;margin-top: 10px;' onclick='showMaker2()'>ver detalhes</button> "

                        + "<button style='background-color:tomato;color: white;float: right;border: none;height: 30px;border-radius: 4px;margin-top: 10px; margin-right:4px' onclick='removeMarker2(" + mk.id + " )'>remover</button> "

                        + "<div>";
                }
                infoWindow.setContent(stringContent);

            });
        }


        // Retorno de chamada de serviço para processar resultados de serviço
        var service_callback = function (response, status) {


            if (status != 'OK') {
                return;
            }
            else {
                mapaAuxiliar.setCenter({ lat: origin.lat, lng: origin.lng });
                mapaAuxiliar.setZoom(9);
            }



            //ADICIONAR OS MARCADORES

            let _legs = response.routes[0].legs;

            //ORIGEM MARKER
            var mkOrigin = new google.maps.Marker({
                position: _legs[0].start_location,
                map: mapaAuxiliar,
                id: 0,
                destinatarioId: null,
                title: origin.name,
                documentos: [],
                calculos: '---', //é inicio de rota, nem vai aparecer
                romaneio: data.romaneio,
                icon: CustomPin(colored),
                label: {
                    color: '#000', fontSize: '12px', fontWeight: '600',
                    text: '0'
                }
            });
            local_markers.push(mkOrigin);
            setMarkerCapabilities2(mkOrigin);
            //note que para imagem a propriedade é de uma forma, mas de svg é outra
            mkOrigin.setIcon({ url: './assets/images/pointw.png', scaledSize: new google.maps.Size(30, 36), });
            //origem.setIcon({path: warehouse,scale: 1, fillColor:'red', strokeColor:'red'});





            //WAYPOINTS MARKERS
            for (var i = 0; i < _legs.length - 1; i++) {
                var mk = new google.maps.Marker({
                    position: _legs[i].end_location,
                    map: mapaAuxiliar,
                    title: _legs[i].end_address,
                    id: i + 1,
                    documentos: stations[i].documentos,
                    destinatarioId: stations[i].destinatarioId,
                    romaneio: data.romaneio,
                    calculos: _legs[i].distance.text + ' - ' + _legs[i].duration.text,
                    icon: CustomPin(colored),
                    label: {
                        color: '#000', fontSize: '12px', fontWeight: '600',
                        text: (i + 1).toString()
                    }
                });
                local_markers.push(mk);
                setMarkerCapabilities2(mk);
            }

            //MARCADOR DESTINO
            var mkDestination = new google.maps.Marker({
                position: chegada.coords,
                map: mapaAuxiliar,
                id: 0,
                destinatarioId: null,
                title: chegada.coords.name,
                documentos: [],
                romaneio: data.romaneio,
                calculos: '--', //naoaparece
                icon: CustomPin(colored),
                label: {
                    color: '#000', fontSize: '12px', fontWeight: '600',
                    text: '-'
                }
            });

            local_markers.push(mkDestination);
            setMarkerCapabilities2(mkDestination);

            // if (chegada.tipo == 'Endereco Motorista') {
            //     mkDestination.setIcon({ url: './assets/images/driver.png', scaledSize: new google.maps.Size(30, 36), });
            // }
            // else {
            //     //só se for do cliente porque o destino sendo a vex nao precisa mais adicionar nada
            // }






            var drawPath = function (path) {
                var pathOptions = {
                    path: path,
                    strokeColor: '#0000CC',
                    strokeWeight: 15,
                    opacity: 0.4,
                    map: mapaAuxiliar
                }
                routePolyline = new google.maps.Polyline(pathOptions);
            }

            var renderer = new google.maps.DirectionsRenderer({ map: mapaAuxiliar });
            var optionsRender = {
                suppressMarkers: true, preserveViewport: true,
                polylineOptions: {
                    strokeColor: colored,
                    strokeWeight: 4,
                    zIndex: zindexPath,
                    strokeOpacity: 0.7
                    //clickable: true,                                                    
                },
                optimizeWaypoints: true,
            }
            renderer.setOptions(optionsRender);
            renderer.setDirections(response);


            var _SetVisibility = function (visible) {
                if (visible == false) {
                    renderer.setMap(null);
                    local_markers.map(px => {
                        px.setMap(null);
                    })
                    animationRoute.setMap(null);
                }
                else {
                    renderer.setMap(mapaAuxiliar);
                    local_markers.map(px => {
                        px.setMap(mapaAuxiliar);
                    })
                }
            }
            var _clearMap = function () {
                renderer.setMap(null);
                local_markers.map(px => {
                    px.setMap(null);
                })
                local_markers = [];
            }



            let animationRoute = new google.maps.Polyline({
                path: [],
                geodesic: true,
                strokeColor: 'black',
                strokeOpacity: 1,
                strokeWeight: 4,
                editable: false,
                zIndex: 9000,
                map: mapaAuxiliar
            });

            var _clearLastAnimation = function () {

                if (executing == true) return;
                animationRoute.setMap(null);
                animationRoute.path = [];
            }


            executing = false;
            var animatePath = function (pathCoords) {

                if (executing == true) return;
                let speed = 500;
                animationRoute.setMap(mapaAuxiliar);
                // break into chunks for animation
                let chunk = Math.ceil(pathCoords.length / speed);
                let totalChunks = Math.ceil(pathCoords.length / chunk);
                let i = 1;
                executing = true;
                function step() {

                    // redraw polyline with bigger chunk        
                    animationRoute.setPath(pathCoords.slice(0, i * chunk));
                    i++;

                    if (i <= totalChunks) {
                        window.requestAnimationFrame(step);
                    }
                    else {
                        executing = false;
                        releasePlay2();
                    }
                }
                window.requestAnimationFrame(step);
            }

            var instance = {
                id: 'dinamicMap001',
                setVisibility: _SetVisibility,
                clearMap: _clearMap,
                renderizador: renderer,
                color: colored,
                summary: response.routes[0].summary,
                romaneio: data.romaneio,
                markers: local_markers,
                route: response.routes[0],
                ways: waypoints,
                infow: infoWindow,
                animator: animatePath,
                end_origin: origin,
                chegada: chegada,
                clearAnimations: _clearLastAnimation
            };

            resolveMain(instance);
        };

        var _origin = origin;
        var waypoints = [];

        if (stations.length > 0) {
            for (var i = 0; i < stations.length; i++) {
                let locator = { lat: stations[i].lat, lng: stations[i].lng }
                waypoints.push({ location: locator, stopover: true });
            }
        }

        var service_options = {
            origin: _origin,
            destination: chegada.coords,
            waypoints: waypoints,
            travelMode: 'DRIVING',
            provideRouteAlternatives: false,
            drivingOptions: {
                departureTime: new Date(),
                //trafficModel: 'pessimistic'
            },
            optimizeWaypoints: true
        }

        // console.log(local_markers);        
        service.route(service_options, service_callback);
    }
    );

    return myPromise;


}

var instancia = null;
async function RenderDinamico(objDest, colored, zindexPath) {
    if (instancia != null) {
        instancia.clearMap();
    }
    if (objDest != null)
        SetDirections2(objDest, colored, zindexPath).then(p => {
            instancia = p;
        })
}