import { EventEmitter, Component, OnInit, Output, ViewChild, Input, } from '@angular/core';
import { FormBuilder, FormGroup} from '@angular/forms';
import { PessoaFormComponent } from '../../pessoa/pessoa-form/pessoa-form.component';


const now = new Date();

@Component({
  selector: 'app-cliente-form',
  templateUrl: './cliente-form.component.html',  
  providers: [],

})
export class ClienteFormComponent implements OnInit {
  
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('dataForm') dataForm: PessoaFormComponent;

  form: FormGroup;

  constructor(    
    private fb: FormBuilder,    
  ) { }

  @Input() model;
  
  ngOnInit(): void {   
     
  }

  initializeForm(obj)
  {    
    setTimeout(() => {
      this.dataForm.InitializeCliente(obj);
    }, 200);  
  }

  get f() {
    return this, this.form.controls;
  }


  Back() {    
    this.form = null;
    var res = {
      mode: 'back',
      result: '---'
    }
    this.OnCallBack.emit(res);
  }
  
  FormCallBack(obj)
  {
    this.Back();
  }
}


