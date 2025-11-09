import {createAction, createActionGroup, emptyProps, props} from '@ngrx/store';
import {User} from '../models/user.interface';
import {UsersListStateInterface} from '../models/users-list-state.interface';

export const UserActions = createActionGroup({
  source: 'User',
  events: {
    'Load Users': emptyProps(),
    'Load Users Success': props<{ users: User[] }>(),
    'Load Users Failure': props<{ error: string }>(),
    'Load User Details': props<{ id: string }>(),
    'Load User Details Success': props<{ user: User }>(),
    'Load User Details Failure': props<{ error: string }>(),
    'Add User': emptyProps(),
    'Add User Success': props<{ user: User }>(),
    'Add User Failure': props<{ error: string }>(),
    'Edit User': props<{ user: User }>(),
    'Edit User Success': props<{ user: User }>(),
    'Edit User Failure': props<{ error: string }>(),
    'Delete User': props<{ user: User }>(),
    'Delete User Success': props<{ user: User }>(),
    'Delete User Failure': props<{ error: string }>(),
    'Update Users List State': props<{ listState: UsersListStateInterface }>(),
    'Clear Users List': emptyProps(),
    'Clear Selected User': emptyProps(),
  },
});

export const NOOP = createAction('[General] NOOP');
