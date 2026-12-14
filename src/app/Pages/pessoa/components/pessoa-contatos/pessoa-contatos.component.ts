import { ChangeDetectorRef, Component, Input, OnInit, QueryList, ViewChildren } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PessoaService } from 'src/app/Business/DataServices/PessoaService';
import { PessoaContato } from 'src/app/Business/Models/pessoaContato';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';

@Component({
  selector: 'app-pessoa-contatos',
  templateUrl: './pessoa-contatos.component.html',
  styleUrls: ['./pessoa-contatos.component.sass']
})
export class PessoaContatosComponent implements OnInit {

  @ViewChildren(SeletorDropdownComponent) children?: QueryList<SeletorDropdownComponent>;
  @Input() Contatos = [];
  @Input() ParentId;
  tiposContato = [];
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private changer: ChangeDetectorRef,
    private pessoaService: PessoaService
  ) { }


  ngOnInit(): void {
    this.form = this.fb.group({
      items: this.fb.array([])
    })
    if (this.Contatos) {
      this.Contatos.forEach(p => {
        this.addItem(p);
      });
    }
    this.pessoaService.ListTiposContato().subscribe(px => {
      let tmp = [];
      px.forEach(x => {
        tmp.push({ id: x.id, caption: x.descricao });
      });
      this.tiposContato = tmp;
      this.refreshDropdowns();
    })

  }

  refreshDropdowns() {
    this.changer.detectChanges();
    this.children.forEach(p => {
      p.SetItems(this.tiposContato);
      p.SetValue(p.id.controls['pessoaTipoContatoId'].value);
    })
  }

  get items() {
    return this.form.controls["items"] as FormArray;
  }

  addItem(line: any) {
    const newItem = this.fb.group({
      nome: [line.nome, [Validators.required]],
      pessoaTipoContatoId: [line.pessoaTipoContatoId],
      valor: [line.valor, [Validators.required]]
    });
    this.items.push(newItem);
  }

  deleteItem(index: number) {
    this.items.removeAt(index);
  }

  AddContato() {
    let item = {
      nome: '',
      pessoaTipoContatoId: 0,
      valor: ''
    } as PessoaContato
    this.addItem(item);
    this.refreshDropdowns();
  }


  DeleteContato(Index: number) {
    this.Contatos.splice(Index, 1);
  }

}
