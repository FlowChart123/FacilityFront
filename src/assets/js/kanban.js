



var _urldomain = '';
var _selecionModeKanban = false;

function iconPrint(d) {
    var _iconPrint = '<i onclick="PrintMe(event,`' + d + '`)" class="header-icon pe-7s-print me-3 text-muted" style="font-size: 18px; position: absolute; right:0px; margin-top: 3px; cursor: pointer;"></i>';
    return _iconPrint;
}

function iconEdit(d) {
    //onclick="removeCard(event,`' + d + '`)"  
    var _iconEdit = '<i  onclick="EditMe(event,`' + d + '`)"  class="header-icon pe-7s-edit me-3 text-muted" style="font-size: 18px; position: absolute; right:0px; margin-top: -13px; cursor: pointer;"></i>';
    return _iconEdit;
}

function iconDelete(d) {
    //onclick="removeCard(event,`' + d + '`)"  
    var _iconDelete = '<i onclick="deleteCard(`' + d + '`)"   class="iconRemover header-icon pe-7s-trash me-3 text-muted" style="font-size: 18px; position: absolute; right:0px; margin-top: 40px; cursor: pointer; z-index:9999999999 "></i>';
    return _iconDelete;
}
function PrintMe(event, d) {
    event.stopPropagation();
    window.acrPrint.zone.run(() => { window.acrPrint.printRomaneio(d) });
}

function EditMe(event, d) {
    event.stopPropagation();    
    window.acrPrint.zone.run(() => { window.acrEdit.editRomaneio(d) });
}


function randomString() {
    var chars = '0123456789abcdefghiklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXTZ';
    var str = '';
    var i = 0;
    for (i = 0; i < 10; i++) {
        // console.log(chars[Math.floor(Math.random() * chars.length)]);
        str += chars[Math.floor(Math.random() * chars.length)];
    }
    return str;
};



function FindKanbanValue(vr) {
    var _list = $(elSort).toArray();
    _tmpx = [];
    _list.map(px => { //each col       
        let l = $(px).children().length;
        let items = $(px).children();
        for (x = 0; x < l; x++) {
            let vrx = $(items[x]).attr('data-number');
            if (vrx.indexOf(vr) > -1) {
                $(items[x]).css('display', 'block');
            }
            else {
                $(items[x]).css('display', 'none');
            }
        }
    })
}




ticketUpdateChannel = new BroadcastChannel('ticketUpdate');
ticketSelectorChannel = new BroadcastChannel('ticketUpdate2');

ticketUpdateChannel.onmessage = function (e) {
    alert('mensagem para o kanban');
};

_ids_kanban = [];

var timer;


function broadCast() {


    if (window_map && window_map.opener) {
        if (_selecionModeKanban == false) {
            broadCastData();
        }
    }
    else {
        if (_ids_kanban.length == 0) return;
        if (_selecionModeKanban == false) {
            window_map = window.open('./mapa', '_blank');
            clearInterval(timer);
            timer = setInterval(function () {
                if (window_map.closed) {
                    clearInterval(timer);
                    deselectAll();
                }
            }, 1000);

            setTimeout(() => {
                broadCastData();
            }, 2000);
        }
    }
}

function broadCastData() {
    ticketUpdateChannel.postMessage({ message: 'add', id: _ids_kanban });
    ticketSelectorChannel.postMessage({ message: 'add', id: _ids_kanban });

}


function createColumn(self, idcol) {
    var $column = $('<div >').addClass('column');
    var $columnTitle = $('<h2>').addClass('column-title').text(self.name);
    var $columnList = $('<ul data-id=' + idcol + '>').addClass('columnt-card-list');
    var $columnDelete = $('<button>').addClass('btn-delete').text('X');
    var $columnAddCard = $('<button>').addClass('add-card').text('+ Card');

    $columnDelete.on('click', function () {
        self.deleteColumn();
    });

    $columnAddCard.on('click', function () {
        contador++;
        self.addCard(new Card(prompt("Nome da coluna"), contador));
    });

    $column.append($columnTitle)
        .append($columnList);
    //.append($columnAddCard)
    //.append($columnDelete);

    return $column;
};

function Column(name, idcol) {
    var self = this;
    this.id = randomString();
    this.name = name;
    this.$element = createColumn(self, idcol);
};

Column.prototype = {
    addCard: function (card) {
        if (card != '' && card != undefined && card != null)
            this.$element.children('ul').append(card.$element)
    },
    deleteColumn: function () {
        this.$element.remove();
    }
};

function deselectAll() {
    $('.card-board-selected').removeClass('card-board-selected');
}

function changeClass(d) {
    _ids_kanban = [];
    $(d).toggleClass('card-board-selected', '');
    setTimeout(() => {
        var list = $('.card-board-selected');
        var list2 = list.toArray();
        list2.map(px => {
            var id = $(px).attr('data-id');
            _ids_kanban.push(id);
        });
        //fuck
        broadCast();
        window.angularComponentReferenceTick.zone.run(() => { window.angularComponentReferenceTick.UpdateCount(); });
    }, 600);

}

contador = 100;
function Card(description, idcard, dados) {
    var self = this;

    this.id = randomString();
    this.description = description;
    this.$element = createCard();

    function createCard() {
        var $card = $(`<li  data-number='${dados.numero}'    data-id=` + idcard + ' onclick="changeClass(this)" >').addClass('card-board');
        //var $cardDescription = $('<p>').addClass('card-description').text(self.description);
        var content = `<div class="kanban-content">` + iconPrint(idcard) +
            iconDelete(idcard) +
            ` <ul class="ul-card"> ` +
            `<li> <b>Número: ${dados.numero} </b></li> ` +
            `<li> <b> Emissão: </b> ${fmtDate(dados.dataEmissao)} </li>` +
            `<li> <b> Veículo Tipo: </b> ${dados.veiculoTipo} </li>` +
            `<li> <b> Capacidade Kg: </b> ${dados.capacidadeKg}</li>` +
            `<li> <b> Motorista: </b>${dados.motorista}</li>` +
            `<li> <b>Transportador: </b> ${dados.transportador}</li>` +
            `<li> <b> Peso Bruto: </b> ${dados.pesoBruto} Kg</li>` +
            `<li> <b> Paradas: </b> ${dados.paradas}</li>` +
            `<li> <b> Notas: </b> ${dados.notas}</li>` +
            `<li> <b> Frete: </b> ${dados.frete}</li>` +
            `<li> <b> Distância Km: </b> ${dados.distanciaKm}</li>` +
            '</ul>' +             
            iconEdit(idcard) +
            '</div>'


        var $cardDelete = $('.iconRemover');// .addClass('btn-delete').text('X');
        $cardDelete.off('click');
        $cardDelete.on('click', function () {
            //self.removeCard();
        });

        $card.append(content);//.append($cardDelete);
        return $card;
    };
};


fmtDate = function (d) {
    let x1 = new Date(d);
    return x1.toLocaleDateString('en-GB');
}

GetStructure = function () {

    ///nao remover os comentários!
    //var sortedIDs = $(elSort).sortable( "toArray", {"attribute": "data-id"});
    var _list = $(elSort).toArray();

    /*_list.map(px=>{        
        console.log('lista: ', $(px).attr('data-id'));
        var abc = $(px).sortable( "toArray", {"attribute": "data-id"});        
        console.log(abc);        
    })*/
}

// function removeCard(event,id)
// {
//         event.stopPropagation();                
//         let _id = $(this.$element).attr('data-id');
//         deleteCard(_id);
//         this.$element.remove();
// }


Card.prototype = {
    removeCard: function () {
        event.stopPropagation();
        let _id = $(this.$element).attr('data-id');
        deleteCard(_id);
        this.$element.remove();
        iddel = 0;

    }
};

function changeKanban(a, b) {
    window.angularComponentReference.zone.run(() => { window.angularComponentReference.changeKanban(a, b); });
}

function deleteCard(el) {
    event.stopPropagation();
    window.angularComponentReference2.zone.run(() => { window.angularComponentReference2.deleteCard(el); });
}



function initSortable() {
    elSort = $('.columnt-card-list').sortable({
        connectWith: '.columnt-card-list',
        forcePlaceholderSize: true,
        placeholder: 'card-placeholder',
        dropOnEmpty: true,
        update: function (ev, ui) {
            // var item = ui.item;
            // var target_prev = ui.item.prev();
            // var target_next = ui.item.next();
            // console.log('item', item);
            // console.log('target_prev', target_prev);
            // console.log('target_next', target_next);            
        },
        // change: function( ev, ui) { console.log('change') },
        // receive: function( ev, ui) { console.log('receive')},
        stop: function (ev, ui) {
            var _list = $(elSort).toArray();
            _tmpx = [];
            _list.map(px => {
                let _id = $(px).attr('data-id');
                let _childs = $(px).sortable("toArray", { "attribute": "data-id" });
                _tmpx.push({
                    id: _id,
                    guids: _childs
                });
            })
            //console.log(_tmpx);  
            changeKanban(_tmpx, 0);
        }

    }).disableSelection();

    elSort.disableSelection();

    // $( elSort).on( "update", function( event, ui ) {        
    //     console.log(event);
    //     console.log(ui);
    // } );

};

var board = null;

function InitKanban() {
    board = {
        name: 'Kanban',
        addColumn: function (column) {
            this.element.append(column.$element);
            initSortable();
        },
        element: $('#board .column-container')
    }

    $('.create-column').on('click', function () {
        // var name = prompt("Nome da coluna");
        // var column = new Column(name);
        // board.addColumn(column);
    });

    // var todoColumn = new Column('Em processamento');
    // var doingColumn = new Column('Roteirizado');
    // var doneColumn = new Column('Finalizado');

    // board.addColumn(todoColumn);
    // board.addColumn(doingColumn);
    // board.addColumn(doneColumn);

    // var card1 = new Card('Romaneio 01');
    // var card2 = new Card('Romaneio 02');

    // todoColumn.addCard(card1);
    // doingColumn.addCard(card2);

};