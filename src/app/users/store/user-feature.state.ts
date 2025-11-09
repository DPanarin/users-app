import {User} from '../models/user.interface';
import {UsersListStateInterface} from '../models/users-list-state.interface';

export const USERS_FEATURE_KEY = 'users';

export interface UsersState {
  list: User[];
  selectedUser: User | null;
  listState: UsersListStateInterface;
  isLoading: boolean;
  error: string | null;
}

export const initialUsersState: UsersState = {
  list: [],
  listState: {
    sortOrder: 'asc',
    sortBy: 'name',
    filterBy: 'name',
  },
  selectedUser: null,
  isLoading: false,
  error: null,
};
