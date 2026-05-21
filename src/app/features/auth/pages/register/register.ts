import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {
  private destroyRef = inject(DestroyRef);
  form = new FormGroup({
    email: new FormControl('',[Validators.required,Validators.email]),
    password: new FormControl('',[Validators.required,Validators.minLength(6)]),
    confirmPassword: new FormControl('',[Validators.required] ),
  });

  get f(){
    return this.form.controls
  }
  submit(){
    console.log(this.form.value);
  }
  ngOnInit(): void {
   const subscription = this.form.valueChanges.pipe(debounceTime(500)).subscribe({
      next: value =>{
        window.localStorage.setItem(
          'saved-login-form',
          JSON.stringify({
            email:value.email,
            password:value.password,
            confirmPassword:value.confirmPassword 

          }))
      }
    })
    this.destroyRef.onDestroy(() => subscription.unsubscribe());
   const savedForm = window.localStorage.getItem('saved-login-form');
   if(savedForm){
    const loadedForm = JSON.parse(savedForm);
    this.form.patchValue({
      email: loadedForm.email,
      password: loadedForm.password,
      confirmPassword: loadedForm.confirmPassword
    })
   }
  }
}
