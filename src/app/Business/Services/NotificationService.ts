import { QueryList, Renderer2, ViewChildren, VERSION, Component } from '@angular/core';
import { cloneDeep, random } from 'lodash-es';
import { Injectable } from '@angular/core';

import {
    GlobalConfig,
    ToastrService,
    
  } from 'ngx-toastr';

  
import Swal from 'sweetalert2';

enum alertTypesEnum{
    success,
    error,
    info,
    warning
}
const types = ['success', 'error', 'info', 'warning'];
  
@Injectable({
    providedIn: 'root'
})

export class NotificationService {   
    constructor(public toastr: ToastrService) {      
        this.options = this.toastr.toastrConfig;  
    }

    
    
  heading = 'Toastr Alerts';
  subheading = 'Notifications represent one of the best ways to give feedback for various users actions.';
  icon = 'pe-7s-glasses icon-gradient bg-love-kiss';

  options: GlobalConfig;
  title = '';
  message = '';
  version = VERSION;
  enableBootstrap = false;
  private lastInserted: number[] = [];
  inline = false;
  inlinePositionIndex = 0;
    
  types = ['success', 'error', 'info', 'warning'];
  type = types[0];
  

  openToast(message: string, title: string, alertType: string) {        
        
    // Clone current config so it doesn't change when ngModel updates
    

    const opt = cloneDeep(this.options);
    const inserted = this.toastr.show(
      message,
      title,
      opt,
      this.options.iconClasses[alertType],      
    );
    if (inserted) {
      this.lastInserted.push(inserted.toastId);
    }
    return inserted;
  }


  openOnly(message: string, title: string, alertType: string, _id:string) {        
        
    // Clone current config so it doesn't change when ngModel updates
    

    const opt = cloneDeep(this.options);
    opt.id=_id;
    const inserted = this.toastr.show(
      message,
      title,
      opt,
      this.options.iconClasses[alertType],            
    );
    if (inserted) {
      this.lastInserted.push(inserted.toastId);
    }
    return inserted;
  }


  clearToasts() {
    this.toastr.clear();
  }

  clearLastToast() {
    this.toastr.clear(this.lastInserted.pop());
  }

  /**
   * Modal (SweetAlert2) com lista de pendências — permanece até o usuário fechar (sem auto-dismiss).
   * Uso típico: validação de formulário antes de POST.
   */
  openValidationListModal(
    issues: { message: string }[],
    title = "Dados incompletos ou inconsistentes"
  ): void {
    if (!issues?.length) {
      return;
    }
    const escape = (s: string) =>
      String(s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    const listItems = issues
      .map(
        (issue, ix) =>
          `<li class="text-start mb-2" style="line-height:1.45"><span class="text-muted me-2 fw-bold">${ix + 1}.</span>${escape(
            issue.message
          )}</li>`
      )
      .join("");
    const html = `
      <p class="text-start mb-2" style="font-size:0.88rem; line-height:1.35">
        Corrija os itens abaixo antes de salvar. O envio ao servidor só será feito quando tudo estiver válido.
      </p>
      <div class="text-start border rounded p-2 bg-light" style="max-height: min(58vh, 430px); overflow-y: auto;">
        <ul class="mb-0 ps-3" style="font-size:0.92rem">${listItems}</ul>
      </div>`;
    Swal.fire({
      title,
      html,
      confirmButtonText: "Entendi",
      width: "min(34em, 92vw)",
      showCloseButton: true,
      allowOutsideClick: true,
      allowEscapeKey: true,
      focusConfirm: true,
      padding: "0.9rem 1rem 1rem 1rem",
      customClass: {
        confirmButton: "btn btn-primary px-4",
        popup: "shadow",
        title: "small fw-semibold mb-1",
      },
      buttonsStyling: false,
    });
  }

  fixNumber(field: string) {
    this.options[field] = Number(this.options[field]);
  }

  setClass(enableBootstrap: boolean) {
    const add = enableBootstrap ? 'bootstrap' : 'normal';
    const remove = enableBootstrap ? 'normal' : 'bootstrap';
    // this.renderer.addClass(document.body, add);
    // this.renderer.removeClass(document.body, remove);
  }

  swalSuccess() {
    Swal.fire({
      position: 'top-end',
      icon: 'success',
      title: 'Your work has been saved',
      showConfirmButton: false,
      timer: 1500
    });
  }

  swalInfo() {
    Swal.fire({
      title: '<strong>HTML <u>example</u></strong>',
      icon: 'info',
      html:
        'You can use <b>bold text</b>, ' +
        '<a href="//sweetalert2.github.io">links</a> ' +
        'and other HTML tags',
      showCloseButton: true,
      showCancelButton: true,
      focusConfirm: false,
      confirmButtonText:
        '<i class="fa fa-thumbs-up"></i> Great!',
      confirmButtonAriaLabel: 'Thumbs up, great!',
      cancelButtonText:
        '<i class="fa fa-thumbs-down"></i>',
      cancelButtonAriaLabel: 'Thumbs down'
    });
  }
  
  swalWarning() {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You wont be able to revert this!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.value) {
        Swal.fire(
          'Deleted!',
          'Your file has been deleted.',
          'success'
        );
      }
    });
  }
  swalError() {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Something went wrong!',
      footer: '<a href>Why do I have this issue?</a>'
    });
  }
  swalConfirm() {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: 'btn btn-success',
        cancelButton: 'btn btn-danger'
      },
      buttonsStyling: false
    });

    swalWithBootstrapButtons.fire({
      title: 'Are you sure?',
      text: 'You wont be able to revert this!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'No, cancel!',
      reverseButtons: true
    }).then((result) => {
      if (result.value) {
        swalWithBootstrapButtons.fire(
          'Deleted!',
          'Your file has been deleted.',
          'success'
        );
      } else if (
        /* Read more about handling dismissals below */
        result.dismiss === Swal.DismissReason.cancel
      ) {
        swalWithBootstrapButtons.fire(
          'Cancelled',
          'Your imaginary file is safe :)',
          'error'
        );
      }
    });
  }
  inputValidation() {
    Swal.fire({
      title: 'Submit your Github username',
      input: 'text',
      inputAttributes: {
        autocapitalize: 'off'
      },
      showCancelButton: true,
      confirmButtonText: 'Look up',
      showLoaderOnConfirm: true,
      preConfirm: (login) => {
        return fetch(`//api.github.com/users/${login}`)
          .then(response => {
            if (!response.ok) {
              throw new Error(response.statusText);
            }
            return response.json();
          })
          .catch(error => {
            Swal.showValidationMessage(
              `Request failed: ${error}`
            );
          });
      },
      allowOutsideClick: () => !Swal.isLoading()
    }).then((result) => {
      if (result.value) {
        Swal.fire({
          title: `${result.value.login}'s avatar`,
          imageUrl: result.value.avatar_url
        });
      }
    });
  }

}