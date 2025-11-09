import {createFeatureSelector, createSelector} from '@ngrx/store';
import {USERS_FEATURE_KEY, UsersState} from './user-feature.state';

export const selectUserState = createFeatureSelector<UsersState>(
  USERS_FEATURE_KEY
);

export const selectUsersList = createSelector(
  selectUserState,
  (state: UsersState) => state.list
);

export const selectError = createSelector(
  selectUserState,
  (state: UsersState) => state.error
);

export const selectListState = createSelector(
  selectUserState,
  (state: UsersState) => state.listState
);

export const selectSelectedUser = createSelector(
  selectUserState,
  (state: UsersState) => state.selectedUser
);

export const selectIsLoading = createSelector(
  selectUserState,
  (state: UsersState) => state.isLoading
);
