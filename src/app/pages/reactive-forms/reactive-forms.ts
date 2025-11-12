import { JsonPipe, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-forms',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, JsonPipe],
  templateUrl: './reactive-forms.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ReactiveForms implements OnInit {
  private fb = inject(FormBuilder);

  public myForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    username: ['', [Validators.required, Validators.minLength(6)]],
  });

  ngOnInit(): void {
    this.myForm.reset({
      name: 'RTX 4060',
      email: 'test@google.com',
      username: 'strider',
    });
  }

  isValidField(field: string): boolean | null {
    return this.myForm.controls[field as keyof typeof this.myForm.controls].errors &&
      this.myForm.controls[field as keyof typeof this.myForm.controls].touched;
  }

  getFieldError(field: string): string | null {
    if (!this.myForm.controls[field as keyof typeof this.myForm.controls]) return null;

    const errors = this.myForm.controls[field as keyof typeof this.myForm.controls].errors || {};

    for (const key of Object.keys(errors)) {
      switch (key) {
        case 'required':
          return 'Este campo es requerido';

        case 'minlength':
          return `Mínimo ${errors['minlength'].requiredLength} caracters.`;

        case 'email':
          return 'No tiene formato de correo';
      }
    }

    return null;
  }

  onSave(): void {
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
      return;
    }

    console.log(this.myForm.value);

    this.myForm.reset({
      email: '',
      name: '',
      username: '',
    });
  }
}