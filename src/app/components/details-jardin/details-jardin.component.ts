import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Jardin } from '../../models/jardin';
import { JardinService } from '../../services/jardin.service';

@Component({
  selector: 'app-details-jardin',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './details-jardin.component.html',
  styleUrls: ['./details-jardin.component.css']
})
export class DetailsJardinComponent implements OnInit {
  jardin: Jardin | undefined;
  notFound = false;
  loading = true;
  error: string | null = null;
  deleting = false;

  constructor(
    private jardinService: JardinService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.jardinService.getJardinById(id).subscribe({
        next: (jardin) => {
          this.jardin = jardin;
          this.loading = false;
        },
        error: (err) => {
          console.error('Erreur lors du chargement:', err);
          this.notFound = true;
          this.loading = false;
        }
      });
    }
  }

  backToList(): void {
    this.router.navigate(['/list-jardin']);
  }

  editJardin(): void {
    if (this.jardin) {
      this.router.navigate(['/modifier-jardin', this.jardin.id]);
    }
  }

  deleteJardin(): void {
    if (this.jardin && confirm('Êtes-vous sûr de vouloir supprimer ce jardin?')) {
      this.deleting = true;
      this.jardinService.deleteJardin(this.jardin.id).subscribe({
        next: () => {
          this.router.navigate(['/list-jardin']);
        },
        error: (err) => {
          console.error('Erreur lors de la suppression:', err);
          this.error = 'Erreur lors de la suppression du jardin';
          this.deleting = false;
        }
      });
    }
  }

  getStatutLabel(statut: boolean): string {
    return statut ? 'Actif' : 'Inactif';
  }
}
