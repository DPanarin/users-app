import {ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {takeUntilDestroyed, toSignal} from '@angular/core/rxjs-interop';
import {ListItem} from '../list-item/list-item';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {combineLatest, debounceTime, map, Observable, take} from 'rxjs';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {
  MatDialog,
} from '@angular/material/dialog';
import {MatPaginatorModule} from '@angular/material/paginator';
import {UsersListStateInterface} from '../../models/users-list-state.interface';
import {selectIsLoading, selectListState, selectUsersList} from '../../store/user-feature.selectors';
import {User} from '../../models/user.interface';
import {filterById, sortById} from '../../helpers/helper-functions';
import {UserActions} from '../../store/user-feature.actions';
import {MatRadioModule} from '@angular/material/radio';
import {UsersGrid} from '../users-grid/users-grid';

@Component({
  selector: 'app-users-list',
  imports: [MatPaginatorModule, ListItem, UsersGrid, MatIconModule, MatButtonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, FormsModule, MatSelectModule, MatProgressSpinnerModule, MatRadioModule],
  standalone: true,
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersList implements OnInit {
  private store = inject(Store);
  readonly dialog = inject(MatDialog);
  private destroy$ = inject(DestroyRef);

  displayType = new FormControl('grid');

  selectOptions = [
    {
      label: 'Name',
      value: 'name'
    },
    {
      label: 'Email',
      value: 'email'
    }
  ];

  sortOrders = ['asc', 'desc'];

  form = new FormGroup({
    sortOrder: new FormControl('asc'),
    sortBy: new FormControl('name'),
    searchString: new FormControl(''),
    filterBy: new FormControl('name'),
  })

  listState: Observable<UsersListStateInterface> = this.store.select(selectListState);
  rawUsersList: Observable<User[]> = this.store.select(selectUsersList);

  list$ = combineLatest([
    this.rawUsersList,
    this.listState
  ]).pipe(
    map(([rawUsersList, listState]) => {
      if (!rawUsersList?.length) {
        return [];
      }

      let resultedList: User[] = [...rawUsersList];

      if (!!listState.searchString) {
        resultedList = filterById<User>(rawUsersList, listState);
      }

      resultedList = sortById<User>(resultedList, listState);

      return resultedList;
    })
  );

  users = toSignal(this.list$, { initialValue: [] });
  isLoading = toSignal(this.store.select(selectIsLoading), { initialValue: false });

  ngOnInit() {
    this.store.dispatch(UserActions.loadUsers());
    this.listState.pipe(take(1)).subscribe((state: UsersListStateInterface) => {
      this.form.patchValue(state, { emitEvent: false });
    })
    this.form.valueChanges.pipe(takeUntilDestroyed(this.destroy$), debounceTime(500))
      .subscribe((formValue) => {
        this.store.dispatch(UserActions.updateUsersListState({ listState: formValue as UsersListStateInterface }));
      })
  }

  openAddEditDialog(user?: User) {
    !!user ?
      this.store.dispatch(UserActions.editUser({user})) :
      this.store.dispatch(UserActions.addUser());
  }

  onDeleteItem(user: User) {
    this.store.dispatch(UserActions.deleteUser({user}))
  }
}
