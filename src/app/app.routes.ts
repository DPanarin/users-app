import { Routes } from '@angular/router';
import {provideState} from '@ngrx/store';
import {provideEffects} from '@ngrx/effects';
import {usersReducer} from './users/store/user-feature.reducer';
import {USERS_FEATURE_KEY} from './users/store/user-feature.state';
import {UserEffects} from './users/store/user-feature.effects';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'users',
    pathMatch: 'full'
  },
  {
    path: 'users',
    loadChildren: () => import('./users/users.routes').then(m => m.USERS_FEATURE_ROUTES),
    providers: [
      provideState(USERS_FEATURE_KEY, usersReducer),
      provideEffects([UserEffects]),
    ],
  },
  {
    path: '**',
    redirectTo: 'users'
  }
];
