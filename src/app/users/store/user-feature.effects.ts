import {inject, Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {UserService} from '../services/user.service';
import {Store} from '@ngrx/store';
import {MatDialog} from '@angular/material/dialog';
import {NOOP, UserActions} from './user-feature.actions';
import {catchError, map, of, switchMap, tap, withLatestFrom} from 'rxjs';
import {selectListState} from './user-feature.selectors';
import {filterByUniqueId} from '../helpers/helper-functions';
import {User} from '../models/user.interface';
import {ActionConfirmationDialog} from '../components/action-confirmation-dialog/action-confirmation-dialog';
import {AddEditUserDialog} from '../components/add-edit-user-dialog/add-edit-user-dialog';

@Injectable()
export class UserEffects {
  private actions$ = inject(Actions);
  private userService = inject(UserService);
  private store = inject(Store);
  private dialog = inject(MatDialog);

  loadUsers$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(UserActions.loadUsers),
      switchMap(() =>
        this.userService.getList().pipe(
          map((users) => UserActions.loadUsersSuccess({ users: filterByUniqueId<User>(users || [], 'id') })),
          catchError((error) => of(UserActions.loadUsersFailure({ error: error.message })))
        )
      )
    );
  });

  loadUserDetails$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(UserActions.loadUserDetails),
      switchMap(({ id }) =>
        this.userService.getUserDetails(id).pipe(
          map((user) => UserActions.loadUserDetailsSuccess({ user })),
          catchError((error) => of(UserActions.loadUserDetailsFailure({ error: error.message })))
        )
      )
    );
  });

  addUser$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(UserActions.addUser),
      switchMap(() => {
        return  this.dialog.open(AddEditUserDialog).afterClosed();
      }),
      withLatestFrom(this.store.select(selectListState)),
      switchMap(([newUser, listState]) => {
        if (!newUser) {
          return of(NOOP());
        }
        return this.userService.addUser(newUser).pipe(
          map((user) => UserActions.addUserSuccess({user})),
            tap(() => {
              if (!!listState.searchString) {
                this.dialog.open(ActionConfirmationDialog, {
                  data: {
                    confirmationText: 'Please note that due to the current filter settings, you might not see the newly added user in the list. If this happens, clear the search field.',
                    confirmButtonText: 'Ok',
                  }
                });
              }
            }),
            catchError((error) => of(UserActions.addUserFailure({error: error.message})))
          );
        }
      )
    )
  });

  deleteUser$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(UserActions.deleteUser),
      switchMap((action) => {
        return this.dialog.open(ActionConfirmationDialog, {
          data: {
            confirmationText: 'Are you sure you want to delete this user?',
            confirmButtonText: 'Delete',
            cancelButtonText: 'Cancel',
            dialogHeaderText: 'Action confirmation',
            shouldShowCancelButton: true
          }
        }).afterClosed().pipe(map((confirmed) => {
          return confirmed ? action.user : false;
        }));
      }),
      switchMap((user) => {
        if (!user) {
          return of(NOOP());
        }
        return this.userService.deleteUser(user).pipe(
          map((user) => UserActions.deleteUserSuccess({user})),
          catchError((error) => of(UserActions.deleteUserFailure({error: error.message})))
        );
        }
      )
    )
  });

  editUser$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(UserActions.editUser),
      switchMap(({ user }) => {
        return  this.dialog.open(AddEditUserDialog, {data: {user}})
          .afterClosed();
      }),
      switchMap((user) => {
        if (!user) {
          return of(NOOP());
        }
        return this.userService.updateUser(user).pipe(
          map((user) => UserActions.editUserSuccess({user})),
          catchError((error) => of(UserActions.editUserFailure({error: error.message})))
        );
        }
      )
    )
  });
}
