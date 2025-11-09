import {Component, Input} from '@angular/core';
import {MatTableModule} from '@angular/material/table';
import {User} from '../../models/user.interface';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule, MatMiniFabButton} from '@angular/material/button';
import {MatTooltip} from '@angular/material/tooltip';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-users-grid',
  imports: [MatTableModule, MatMiniFabButton, MatTooltip, MatIconModule, MatButtonModule, RouterLink],
  standalone: true,
  templateUrl: './users-grid.html',
  styleUrl: './users-grid.scss',
})
export class UsersGrid {
  @Input() items: User[] = [];

  displayedColumns: string[] = ['firstName', 'lastName', 'email', 'actions'];
}
