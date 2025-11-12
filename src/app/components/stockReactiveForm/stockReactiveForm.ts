import { JsonPipe, NgFor, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Stock } from '../../interfaces/stock.interface';

@Component({
  selector: 'stock-reactive-form',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe, NgIf, NgFor],
  templateUrl: './stockReactiveForm.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockReactiveForm {
  private fb = inject(FormBuilder);

  OnNewStock = output<Stock>();

  public stockReactiveForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
    cantidad: [0, [Validators.required, Validators.min(1), Validators.max(10000)]],
    category: ['', [Validators.required]],
    description: ['', [Validators.maxLength(200)]]
  });
  
  successMessage: string | null = null;

  // Categorías disponibles
  categories = [
    { value: 'electronics', label: 'Electrónicos' },
    { value: 'furniture', label: 'Muebles' },
    { value: 'office', label: 'Oficina' },
    { value: 'supplies', label: 'Suministros' },
    { value: 'tools', label: 'Herramientas' }
  ];

  addStock() {
    if (this.stockReactiveForm.valid) {
      const formValue = this.stockReactiveForm.value;
      const newStock: Stock = {
        id: Math.floor(Math.random() * 100000),
        name: `${formValue.name} (${this.getCategoryLabel(formValue.category!)})`,
        cantidad: formValue.cantidad!
      };

      this.OnNewStock.emit(newStock);
      this.resetForm();
      this.successMessage = 'Stock agregado exitosamente';
      setTimeout(() => this.successMessage = null, 3000);
    } else {
      // Marcar todos los campos como tocados para mostrar errores
      this.markAllFieldsAsTouched();
    }
  }

  resetForm() {
    this.stockReactiveForm.reset();
    this.stockReactiveForm.patchValue({ 
      cantidad: 0,
      name: '',
      category: '',
      description: ''
    });
  }

  markAllFieldsAsTouched() {
    Object.keys(this.stockReactiveForm.controls).forEach(key => {
      this.stockReactiveForm.get(key)?.markAsTouched();
    });
  }

  // Método para obtener errores de un campo específico
  getFieldError(fieldName: string): string | null {
    const field = this.stockReactiveForm.get(fieldName);
    if (field && field.errors && field.touched) {
      if (field.errors['required']) {
        return this.getRequiredMessage(fieldName);
      }
      if (field.errors['minlength']) {
        return `Debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
      }
      if (field.errors['maxlength']) {
        return `No puede exceder ${field.errors['maxlength'].requiredLength} caracteres`;
      }
      if (field.errors['min']) {
        return `El valor mínimo es ${field.errors['min'].min}`;
      }
      if (field.errors['max']) {
        return `El valor máximo es ${field.errors['max'].max}`;
      }
    }
    return null;
  }

  private getRequiredMessage(fieldName: string): string {
    const messages: { [key: string]: string } = {
      'name': 'El nombre del producto es requerido',
      'cantidad': 'La cantidad es requerida',
      'category': 'La categoría es requerida',
      'description': 'La descripción es opcional'
    };
    return messages[fieldName] || 'Este campo es requerido';
  }

  // Método para verificar si un campo es válido
  isFieldValid(fieldName: string): boolean {
    const field = this.stockReactiveForm.get(fieldName);
    return field ? field.valid && field.touched : false;
  }

  // Método para verificar si un campo es inválido
  isFieldInvalid(fieldName: string): boolean {
    const field = this.stockReactiveForm.get(fieldName);
    return field ? field.invalid && field.touched : false;
  }

  // Obtener el label de la categoría
  private getCategoryLabel(value: string): string {
    const category = this.categories.find(cat => cat.value === value);
    return category ? category.label : value;
  }
}