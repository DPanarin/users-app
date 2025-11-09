import {Component, inject, OnDestroy, OnInit} from '@angular/core';
import {MatButton, MatMiniFabButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {Store} from '@ngrx/store';
import {toSignal} from '@angular/core/rxjs-interop';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {selectIsLoading, selectSelectedUser} from '../../store/user-feature.selectors';
import {UserActions} from '../../store/user-feature.actions';
import {MatTooltip} from '@angular/material/tooltip';
import {MatDialog} from '@angular/material/dialog';
import {Actions, ofType} from '@ngrx/effects';
import {take} from 'rxjs';

@Component({
  selector: 'app-user-details',
  imports: [
    MatButton,
    MatIcon,
    RouterLink,
    MatProgressSpinner,
    MatMiniFabButton,
    MatTooltip
  ],
  standalone: true,
  templateUrl: './user-details.html',
  styleUrl: './user-details.scss',
})
export class UserDetails implements OnInit, OnDestroy {
  private store = inject(Store);
  private activatedRoute = inject(ActivatedRoute);
  readonly dialog = inject(MatDialog);
  private actions$ = inject(Actions);
  private router = inject(Router);

  userDetails = toSignal(this.store.select(selectSelectedUser));
  isLoading = toSignal(this.store.select(selectIsLoading), { initialValue: false });

  ngOnInit() {
    const userId = this.activatedRoute.snapshot.paramMap.get('id');
    if (userId) {
      this.store.dispatch(UserActions.loadUserDetails({ id: userId }));
    }
  }

  ngOnDestroy(): void {
    this.store.dispatch(UserActions.clearSelectedUser());
  }

  editItem() {
    const userDetails = this.userDetails();
    !!userDetails && this.store.dispatch(UserActions.editUser({user: userDetails}));
  }

  deleteItem() {
    const userDetails = this.userDetails();
    !!userDetails && this.store.dispatch(UserActions.deleteUser({user: userDetails}));

    this.actions$
      .pipe(ofType(UserActions.deleteUserSuccess), take(1))
      .subscribe(() => this.router.navigate(['../', 'list']));
  }
}
