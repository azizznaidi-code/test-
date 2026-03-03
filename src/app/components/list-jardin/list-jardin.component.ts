import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Jardin } from '../../models/jardin';
import { JardinService } from '../../services/jardin.service';

@Component({
  selector: 'app-list-jardin',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './list-jardin.component.html',
  styleUrls: ['./list-jardin.component.css']
})
export class ListJardinComponent implements OnInit {
  jardins: Jardin[] = [];
  loading = true;
  error: string | null = null;

  constructor(private jardinService: JardinService) {}

  ngOnInit(): void {
    this.loadJardins();
  }

  loadJardins(): void {
    this.loading = true;
    this.error = null;
    this.jardinService.getJardins().subscribe({
      next: (jardins) => {
        this.jardins = jardins;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des jardins:', err);
        this.error = 'Erreur lors du chargement des jardins';
        this.loading = false;
      }
    });
  }

  deleteJardin(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce jardin?')) {
      this.jardinService.deleteJardin(id).subscribe({
        next: () => {
          this.loadJardins();
        },
        error: (err) => {
          console.error('Erreur lors de la suppression:', err);
          this.error = 'Erreur lors de la suppression du jardin';
        }
      });
    }
  }

  getStatutLabel(statut: boolean): string {
    return statut ? 'Actif' : 'Inactif';
  }
}
