import {Routes} from '@angular/router';
import {provideState} from '@ngrx/store';
import {provideEffects} from '@ngrx/effects';
import {USERS_FEATURE_KEY, UsersState} from './store/user-feature.state';
import {usersReducer} from './store/user-feature.reducer';
import {UserEffects} from './store/user-feature.effects';
import {UsersList} from './components/users-list/users-list';
import {UserDetails} from './components/user-details/user-details';

export const USERS_FEATURE_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'list',
    pathMatch: 'full'
  },
  {
    path: 'list',
    component: UsersList,
    providers: [
      provideState<UsersState>({
        // @ts-ignore
        key: USERS_FEATURE_KEY,
        reducer: usersReducer,
      }),
      provideEffects([UserEffects]),
    ]
  },
  {
    path: ':id',
    component: UserDetails
  }
];
