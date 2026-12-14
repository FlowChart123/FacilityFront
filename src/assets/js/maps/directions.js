var window_map = null;
var last_marker_opened = null;

CSS_COLOR_NAMES = [
    "#FF0000", // Vermelho
    "#00FF00", // Verde
    "#0000FF", // Azul
    "#FFFF00", // Amarelo
    "#FF00FF", // Magenta
    "#00FFFF", // Ciano
    "#F0F8FF", // Azul claro
    "#800080", // Roxo
    "#E60000", // Laranja
    "#008000", // Verde escuro
    "#000080", // Azul marinho
    "#FFFF80", // Amarelo claro
    "#FF8000", // Laranja escuro
    "#80FF80", // Verde menta
    "#C0C0C0", // Cinza
    "#FFC0CB", // Salmão
    "#A9A9A9", // Cinza médio
    "#40E0D0", // Turquesa
    "#663399", // Violeta
    "#FF69B4", // Rosa choque
    "#FFE5CC", // Pêssego
    "#9999FF", // Azul lavanda
    "#F0FFF0", // Verde água
    "#00FFFF", // Ciano claro
    "#FF0080", // Rosa
    "#E9967A", // Laranja queimado
    "#90EE90", // Verde limão
    "#FF7F50", // Coral
    "#B22222", // Marrom
    "#808080", // Cinza escuro
    "#00CED1", // Azul turquesa
    "#D3D3D3", // Cinza claro médio
    "#FF1493", // Rosa escuro
    "#C71585", // Vermelho magenta
    "#FFA07A", // Laranja avermelhado
    "#4285F4", // Azul celeste
    "#F4A460", // Terracota
    "#228B22", // Verde floresta
    "#CD5C5C", // Bordô
    "#F5F5F5", // Branco acinzentado
    "#E6E6FA", // Lavanda
    "#98FB98", // Verde primavera
    "#FFD700", // Dourado
    "#DAA520", // Ocre
    "#B0C4DE", // Azul bebê
    "#F08080", // Vermelho coral
    "#DEB887", // Biscoito
    "#5F9EA0", // Azul turquesa escuro
    "#DCDCDC", // Cinza pérola
    "#F8F8FF", // Branco neve
    "#D35400", // Laranja escuro
    "#6B8E23", // Verde musgo
    "#B4CDCD", // Cinza azulado
    "#F0FFF0", // Verde água claro
    "#FFFFE0", // Creme
    "#C6C6C6", // Cinza claro escuro
    "#99FF99", // Verde bandeira
    "#AFEEEE", // Verde menta claro
    "#FFE6B4", // Pêssego claro
    "#8B4513", // Marrom escuro
    "#00BFFF", // Azul água
    "#EBEBEA", // Cinza claro muito claro
    "#FAEBD7", // Bege
    "#4D5D17", // Verde musgo escuro
    "#E0FFFF", // Amarelo claro
    "#FFFFF0", // Branco marfim
    "#FDF5E6", // Creme claro
    "#20B2AA", // Azul turquesa claro
    "#A52A2A", // Vermelho vinho
    "#573C61", // Marrom avermelhado
    "#E4F0FA", // Azul celeste claro
    "#FFF0F0", // Rosa claro
    "#FCE883", // Amarelo ouro
    "#F5DEB3", // Bege médio
    "#455D70", // Cinza az
];


function showMaker() {
    //console.log(last_marker_opened);
    window.selectionMarkerReference.zone.run(() => { window.selectionMarkerReference.SelectMarker(last_marker_opened); });
}


var blockdocs = [];

function removeMarker(mk) {
    window.selectionMarkerReference3.zone.run(() => { window.selectionMarkerReference3.DeleteMarker(last_marker_opened); });
}



function releasePlay() {
    //console.log(last_marker_opened);
    window.cursingReference.zone.run(() => { window.cursingReference.ReleasePlay(); });
}



var directionsProcessed = [];
var _lastzIndex = -1;
var _directs = [
];
var _api_endpoint = '';

// { id: '771640F0-AD47-42F8-8200-AE1CE723D3E6', color: 'red' },   
ticketUpdateChannel.onmessage = async (event) => {
    if (event.data.message = 'add') {
        var route = event.data.id;
        indcolor = 0;
        _lastzIndex = -1;
        _directs = [];
        directionsProcessed.map(px => {
            px.clearMap();
        });

        directionsProcessed = [];
        route.map(p => {
            _directs.push(
                { id: p, color: CSS_COLOR_NAMES[indcolor] }
            )
            indcolor++;
        })

        //window.localStorage.setItem('locations', JSON.stringify(_directs));

        if (route.length == 0) {
            directionsProcessed.map(ox => {
                ox.clearMap();
            })
            //directionsProcessed=[];
        }
        else {
            RefreshDirections();
        }
    }
};


async function SetDirections(quest, colored, zindexPath) {



    const { Map, InfoWindow } = await google.maps.importLibrary("maps");
    const { AdvancedMarkerElement, PinElement } = await google.maps.importLibrary(
        "marker",
    );
    const infoWindow = new InfoWindow();

    const myPromise = new Promise((resolveMain, rejectMain) => {

        $.ajax({
            url: _api_endpoint + "/roteirizacao/ListEnderecosRoteirizacao/" + quest,
            contentType: "application/json; charset=utf-8",
            type: 'get',
            dataType: 'json',
            success: function (data) {

                console.log(data);
                var local_markers = [];
                var service = new google.maps.DirectionsService;

                var vexAddress = { lat: -23.4096138, lng: -46.8359744, name: 'Vex Logística' };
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
                        lat: px.location.latitude, lng: px.location.longitude, name: px.location.formattedAddress, documentos: docs
                    })
                })



                stations = stations.slice(0, 25);

                // Zoom e centralização do mapa automaticamente por estações (cada estação estará na área visível do mapa)
                var lngs = stations.map(function (station) { return station.lng; });
                var lats = stations.map(function (station) { return station.lat; });


                map.fitBounds({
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


                        last_marker_opened = mk;
                        let stringContent = '';
                        if (mk.title.toString().indexOf('Vex') > -1 || mk.title.toString().indexOf('Motorista') > -1) {
                            stringContent = "<div>" + mk.title + ' (' + mk.calculos + ")";
                        }
                        else {

                            let n = '';
                            if (mk.documentos) n = findVal(mk.documentos, 'destinatario').nome;

                            stringContent = "<div>" + n + '<br/>' + mk.title + ' (' + mk.calculos + ")"

                                + " <br/> "

                                + "<button style='background-color: steelblue;color: white;float: right;border: none;height: 30px;border-radius: 4px;margin-top: 10px;' onclick='showMaker()'>ver detalhes</button> "

                                + "<button style='background-color:tomato;color: white;float: right;border: none;height: 30px;border-radius: 4px;margin-top: 10px; margin-right:4px' onclick='removeMarker()'>remover</button> "

                                + "<div>";
                        }
                        infoWindow.setContent(stringContent);

                    });
                }


                // Retorno de chamada de serviço para processar resultados de serviço
                var service_callback = function (response, status) {


                    if (status != 'OK') {
                        console.log('Directions request failed due to ' + status);
                        return;
                    }
                    else {
                        map.setCenter({ lat: origin.lat, lng: origin.lng });
                        map.setZoom(9);
                    }



                    //ADICIONAR OS MARCADORES

                    let _legs = response.routes[0].legs;

                    //ORIGEM MARKER
                    var mkOrigin = new google.maps.Marker({
                        position: _legs[0].start_location,
                        map: map,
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
                            map: map,
                            title: _legs[i].end_address,
                            documentos: stations[i].documentos,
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
                        map: map,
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
                            map: map
                        }
                        routePolyline = new google.maps.Polyline(pathOptions);
                    }

                    var renderer = new google.maps.DirectionsRenderer({ map: map });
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
                            renderer.setMap(map);
                            local_markers.map(px => {
                                px.setMap(map);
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
                        map: map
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
                        animationRoute.setMap(map);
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
                                releasePlay();
                            }
                        }
                        window.requestAnimationFrame(step);
                    }

                    var instance = {
                        id: quest,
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
                console.log(service_options);
                service.route(service_options, service_callback);
            },
            failure: function (data) {
                console.log("Failure: " + data);
            },
            error: function (data) {
                alert("Error: " + data);
            }
        });


        // build up a polyline of our route


        //     const mPromise = new Promise((resolve, reject) => {
        //         var distanceMatrixService = new google.maps.DistanceMatrixService();
        //         var origins = [new google.maps.LatLng(a.lat(), a.lng())];
        //         var destinations = [new google.maps.LatLng(b.lat(), b.lng())];
        //         var matrixOptions = {
        //             origins: origins,
        //             destinations: destinations, // customer address
        //             travelMode: 'DRIVING',
        //             unitSystem: google.maps.UnitSystem.METRIC
        //         };

        //         // Call Distance Matrix service                
        //         distanceMatrixService.getDistanceMatrix(matrixOptions, (response, status) => {
        //             if (status !== "OK") {
        //                 alert("Error with distance matrix");
        //                 return;
        //             }
        //             //console.log("Matrix Rotas:",response);    
        //             let routes = response.rows[0].elements;
        //             resolve(routes[0].distance.text + ' - ' + routes[0].duration.text);
        //         });
        //     });
        //     return mPromise;
        // };
    });

    return myPromise;


}


CalcularDistancia = function (a, b) {

    const mPromise = new Promise((resolve, reject) => {
        var distanceMatrixService = new google.maps.DistanceMatrixService();
        var origins = [new google.maps.LatLng(a.lat(), a.lng())];
        var destinations = [new google.maps.LatLng(b.lat(), b.lng())];
        var matrixOptions = {
            origins: origins,
            destinations: destinations, // customer address
            travelMode: 'DRIVING',
            unitSystem: google.maps.UnitSystem.METRIC
        };

        // Call Distance Matrix service                
        distanceMatrixService.getDistanceMatrix(matrixOptions, (response, status) => {
            if (status !== "OK") {
                alert("Error with distance matrix");
                return;
            }
            //console.log("Matrix Rotas:",response);    
            let routes = response.rows[0].elements;
            resolve(routes[0].distance.text + ' - ' + routes[0].duration.text);
        });
    });
    return mPromise;
};

async function RefreshDirections() {
    if (_directs.length > 0) {
        _directs.map(px => {
            _lastzIndex++;

            let having = false;
            directionsProcessed.map(h => {
                if (h.id == px.id) having = true;
            });
            if (!having) {
                SetDirections(px.id, px.color, _lastzIndex).then(abc => {

                    directionsProcessed.push(abc);
                    window.angularComponentReferenceDirections.zone.run(() => { window.angularComponentReferenceDirections.ArriveData(directionsProcessed) });
                });
            }

        })
    }
}

async function InitDirections() {
    await RefreshDirections();
}


