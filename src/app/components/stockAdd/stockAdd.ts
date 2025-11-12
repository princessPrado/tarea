import { JsonPipe,NgIf} from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule,Validators } from '@angular/forms';
import { Stock } from '../../interfaces/stock.interface';

@Component({
    selector: 'stock-add',
    standalone : true,
    imports: [ReactiveFormsModule, NgIf, JsonPipe],
    templateUrl: './stockAdd.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockAdd {
    private fb = inject(FormBuilder);

    OnNewStock = output<Stock>();
    successMessage: string | null = null;

    public stockForm = this.fb.group({
        name: ['', [Validators.required, Validators.minLength(3)]],
        cantidad: [0, [Validators.required,Validators.min(1)]] 
    });

    addStock() {
        if (this.stockForm.valid) {
            try {
                // Get form values safely
                const formValues = this.stockForm.value;
                
                // Validate required fields
                if (!formValues.name || formValues.cantidad === null || formValues.cantidad === undefined) {
                    console.error('Form validation failed: missing required fields');
                    return;
                }

                // Create new stock object with proper ID generation
                const newStock: Stock = {
                    id: this.generateUniqueId(),
                    name: formValues.name.trim(),
                    cantidad: formValues.cantidad as number
                };

                // Emit the new stock
                this.OnNewStock.emit(newStock);
                
                // Reset form with success state
                this.resetForm();
                
                // Log success (can be replaced with user notification)
                console.log('Stock added successfully:', newStock);
                this.successMessage = 'Stock agregado exitosamente';
                setTimeout(() => this.successMessage = null, 3000);
                
            } catch (error) {
                console.error('Error adding stock:', error);
                // Handle error appropriately (show user notification, etc.)
            }
        }
    }

    private generateUniqueId(): number {
        // More reliable ID generation using timestamp + random
        return Date.now() + Math.floor(Math.random() * 1000);
    }

    private resetForm(): void {
        // Reset form and set default values in one operation
        this.stockForm.reset({
            name: '',
            cantidad: 0
        });
        
        // Mark form as pristine and untouched
        this.stockForm.markAsPristine();
        this.stockForm.markAsUntouched();
    }

  
  getFieldError(fieldName: string): string | null {
    const field = this.stockForm.get(fieldName);
    if (field && field.errors && field.touched) {
      if (field.errors['required']) {
        return `${fieldName === 'name' ? 'Nombre' : 'Cantidad'} es requerido`;
      }
      if (field.errors['minlength']) {
        return `${fieldName === 'name' ? 'Nombre' : 'Cantidad'} debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
      }
      if (field.errors['min']) {
        return `${fieldName === 'name' ? 'Nombre' : 'Cantidad'} debe ser mayor a ${field.errors['min'].min}`;
      }
    }
    return null;
  }

  
  isFieldValid(fieldName: string): boolean {
    const field = this.stockForm.get(fieldName);
    return field ? field.valid && field.touched : false;
  }

  
  isFieldInvalid(fieldName: string): boolean {
    const field = this.stockForm.get(fieldName);
    return field ? field.invalid && field.touched : false;
  }
}


