import {UserActions} from './user-feature.actions';
import {createReducer, on} from '@ngrx/store';
import {initialUsersState} from './user-feature.state';

export const usersReducer = createReducer(
  initialUsersState,

  on(UserActions.loadUsers, (state) => ({
    ...state,
    isLoading: true,
    error: null,
  })),

  on(UserActions.loadUsersSuccess, (state, { users }) => ({
    ...state,
    list: users,
    isLoading: false,
    error: null,
  })),

  on(UserActions.loadUsersFailure, (state, { error }) => ({
    ...state,
    list: [],
    isLoading: false,
    error,
  })),

  on(UserActions.loadUserDetails, (state) => ({
    ...state,
    isLoading: true,
    error: null,
    selectedUser: null,
  })),

  on(UserActions.loadUserDetailsSuccess, (state, { user }) => ({
    ...state,
    selectedUser: user,
    isLoading: false,
    error: null,
  })),

  on(UserActions.loadUserDetailsFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error,
    selectedUser: null,
  })),

  on(UserActions.updateUsersListState, (state, { listState }) => ({
    ...state,
    listState: {
      ...state.listState,
      ...listState
    }
  })),

  on(UserActions.addUser, (state) => ({
    ...state,
    error: null,
  })),

  on(UserActions.addUserSuccess, (state, { user }) => ({
    ...state,
    list: [...state.list, user],
    isLoading: false,
    error: null,
  })),

  on(UserActions.editUserSuccess, (state, { user }) => ({
    ...state,
    list: state.list.map((listUser) => listUser.id === user.id ? user : listUser),
    selectedUser: state.selectedUser?.id === user.id ? user : null,
    isLoading: false,
    error: null,
  })),

  on(UserActions.addUserFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error: error,
  })),

  on(UserActions.clearSelectedUser, (state) => ({
    ...state,
    selectedUser: null,
  })),
  on(UserActions.clearUsersList, () => ({
    ...initialUsersState
  }))
);
