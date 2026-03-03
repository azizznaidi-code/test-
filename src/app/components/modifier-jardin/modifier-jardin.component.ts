import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { JardinService } from '../../services/jardin.service';

@Component({
  selector: 'app-modifier-jardin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './modifier-jardin.component.html',
  styleUrls: ['./modifier-jardin.component.css']
})
export class ModifierJardinComponent implements OnInit {
  form: FormGroup;
  submitted = false;
  jardinId: string | null = null;
  loading = true;
  error: string | null = null;
  submitting = false;

  constructor(
    private formBuilder: FormBuilder,
    private jardinService: JardinService,
    private route: ActivatedRoute,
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

  ngOnInit(): void {
    this.jardinId = this.route.snapshot.paramMap.get('id');
    
    if (this.jardinId) {
      this.jardinService.getJardinById(this.jardinId).subscribe({
        next: (jardin) => {
          const dateStr = new Date(jardin.dateentretien).toISOString().split('T')[0];
          this.form.patchValue({
            adresse: jardin.adresse,
            surface: jardin.surface,
            dateentretien: dateStr,
            statut: jardin.statut
          });
          this.loading = false;
        },
        error: (err) => {
          console.error('Erreur lors du chargement du jardin:', err);
          this.error = 'Erreur lors du chargement du jardin';
          this.loading = false;
        }
      });
    }
  }

  get f() {
    return this.form.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    this.error = null;

    if (this.form.invalid || !this.jardinId) {
      return;
    }

    this.submitting = true;
    const formData = {
      ...this.form.value,
      dateentretien: new Date(this.form.value.dateentretien),
      surface: parseFloat(this.form.value.surface)
    };

    this.jardinService.updateJardin(this.jardinId, formData).subscribe({
      next: () => {
        this.submitting = false;
        this.router.navigate(['/list-jardin']);
      },
      error: (err) => {
        console.error('Erreur lors de la modification:', err);
        this.error = 'Erreur lors de la modification du jardin';
        this.submitting = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/list-jardin']);
  }
}
