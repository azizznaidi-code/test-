import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { JardinService } from '../../services/jardin.service';

@Component({
  selector: 'app-ajout-jardin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ajout-jardin.component.html',
  styleUrls: ['./ajout-jardin.component.css']
})
export class AjoutJardinComponent {
  form: FormGroup;
  submitted = false;
  loading = false;
  error: string | null = null;

  constructor(
    private formBuilder: FormBuilder,
    private jardinService: JardinService,
    private router: Router
  ) {
    this.form = this.formBuilder.group({
      adresse: ['', [
        Validators.required,
        Validators.minLength(5)
      ]],
      surface: ['', [
        Validators.required,
        Validators.min(50),
        Validators.pattern(/^\d+(\.\d{1,2})?$/)
      ]],
      dateentretien: ['', Validators.required],
      statut: [false]
    });
  }

  get f() {
    return this.form.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    this.error = null;

    if (this.form.invalid) {
      return;
    }

    this.loading = true;
    const formData = {
      ...this.form.value,
      dateentretien: new Date(this.form.value.dateentretien),
      surface: parseFloat(this.form.value.surface)
    };

    this.jardinService.addJardin(formData).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/list-jardin']);
      },
      error: (err) => {
        console.error('Erreur lors de l\'ajout:', err);
        this.error = 'Erreur lors de l\'ajout du jardin';
        this.loading = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/list-jardin']);
  }
}
