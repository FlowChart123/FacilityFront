
async function CalculateRoute(points) {

    const { Map, InfoWindow } = await google.maps.importLibrary("maps");
    const { AdvancedMarkerElement, PinElement } = await google.maps.importLibrary(
        "marker",
    );

    const myPromise = new Promise((resolveMain, rejectMain) => {
        var service = new google.maps.DirectionsService;
        var vexAddress = { lat: -23.4096138, lng: -46.8359744, name: 'Vex Logística' };
        var origin = vexAddress;

        let stations = [
        ];


        // if (tipo_chegada!=null) {
        //     try {                
        //         chegada.tipo = tipo_chegada;
        //         if (tipo_chegada == 'Endereco Empresa') {
        //             chegada.tipo = 'Endereco Empresa';
        //             chegada.coords = { lat: vexAddress.lat, lng: vexAddress.lng, name: 'Vex Logística' };
        //         }
        //         else if (tipo_chegada == 'Endereco Motorista') {
        //             try {
        //                 let item = data.romaneio.romaneioCarga.veiculo.motorista.pessoa.pessoaEnderecos[0].endereco;
        //                 chegada.descricao = item.enderecoDocumento + ', ' + item.numero + ' - ' + item.nomeBairro + ' - ' + item.nomeMunicipio + ' - ' + item.uf;
        //                 chegada.coords = { lat: item.latitude, lng: item.longitude, name: 'Endereco Motorista' };
        //             }
        //             catch (e) { console.log('error', e); }
        //         }
        //     }
        //     catch (e) {

        //     }
        // }


        points.map(px => {
            stations.push({
                lat: px.latitude, lng: px.longitude
            })
        })
        stations = stations.slice(0, 25);

        var service_callback = function (response, status) {

            if (status != 'OK') {
                console.log('Directions request failed due to ' + status);
                return;
            }
            let _legs = response.routes[0].legs;

            var instance = {
                points: points,
                route: response.routes[0],
                ways: waypoints,
                end_origin: origin,
           };
            resolveMain(instance);
        };

        var _origin = origin;
        var waypoints = [];

        if (stations.length > 0) {
            for (var i = 0; i < stations.length - 2; i++) {
                waypoints.push({ location: stations[i], stopover: true });
            }
        }

        var service_options = {
            origin: _origin,
            destination: stations[stations.length - 1],
            waypoints: waypoints,
            travelMode: 'DRIVING',
            provideRouteAlternatives: false,
            drivingOptions: {
                departureTime: new Date(),
            },
            optimizeWaypoints: true
        }        
        service.route(service_options, service_callback);
    });

    return myPromise;
}


async function CalculateEndPoint(pontoInicial, pontoFinal) {  
    //pontofinal = suponhando que o inicio é a vex

    const { Map, InfoWindow } = await google.maps.importLibrary("maps");
    const { AdvancedMarkerElement, PinElement } = await google.maps.importLibrary(
        "marker",
    );

    const myPromise = new Promise((resolveMain, rejectMain) => {
        var service = new google.maps.DirectionsService;
        var vexAddress = { lat: -23.4096138, lng: -46.8359744, name: 'Vex Logística' };
        var origin = pontoInicial;

        let stations = [
        ];

        

        var service_callback = function (response, status) {

            if (status != 'OK') {
                console.log('Directions request failed due to ' + status);                
                rejectMain();
                return;
            }
            let _legs = response.routes[0].legs;

            var instance = {
                chegada: pontoFinal,
                route: response.routes[0],                
                end_origin: origin,
           };
            resolveMain(instance);
        };

        var _origin = origin;
        var waypoints = [];

        var service_options = {
            origin: _origin,
            destination: pontoFinal,
            waypoints: [],
            travelMode: 'DRIVING',
            provideRouteAlternatives: false,
            drivingOptions: {
                departureTime: new Date(),
            },
            optimizeWaypoints: true
        }        
        service.route(service_options, service_callback);
    });

    return myPromise;
}



async function testarRotas() {
    let pontos = [
        { latitude: -22.883333, longitude: -46.566667 },
        { latitude: -22.823333, longitude: -46.616667 },
        { latitude: -22.823333, longitude: -46.516667 },
        { latitude: -22.943333, longitude: -46.616667 },
        { latitude: -22.943333, longitude: -46.516667 },
        { latitude: -22.875000, longitude: -46.560000 },
        { latitude: -22.871667, longitude: -46.551667 },
        { latitude: -22.850000, longitude: -46.650000 },
        { latitude: -22.833333, longitude: -46.633333 },
    ];
    CalculateRoute(pontos).then(px=>{
        console.log('calculo da rota efetivado: ', px);
    })

    let ini = {lat:pontos[0].latitude,lng: pontos[0].longitude};
    let fim = {lat:pontos[1].latitude,lng: pontos[1].longitude};
    CalculateEndPoint(ini,fim).then(px=>{
        console.log('calculo do edpoint efetivado: ', px);
    })
}
