import {Component, inject, OnInit} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';

import {
  MAT_DIALOG_DATA, MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {Store} from '@ngrx/store';
import {MatIcon} from '@angular/material/icon';
import {MatFormField} from '@angular/material/form-field';
import {MatInput, MatLabel} from '@angular/material/input';
import {MatButton, MatIconButton} from '@angular/material/button';
import {take} from 'rxjs';
import {Actions, ofType} from '@ngrx/effects';
import {User} from '../../models/user.interface';
import {UserActions} from '../../store/user-feature.actions';

export interface AddEditUserDialogData {
  user: User;
}

@Component({
  selector: 'app-add-edit-user-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogClose,
    MatIcon,
    MatFormField,
    MatInput,
    MatLabel,
    MatDialogTitle,
    MatIconButton,
    MatDialogContent,
    MatDialogActions,
    MatButton
  ],
  templateUrl: './add-edit-user-dialog.html',
  styleUrl: './add-edit-user-dialog.scss',
})
export class AddEditUserDialog implements OnInit {
  readonly data: AddEditUserDialogData = inject(MAT_DIALOG_DATA);

  dialogRef = inject(MatDialogRef);

  isEditMode: boolean = false;

  form = new FormGroup({
    id: new FormControl(),
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
  })

  ngOnInit(): void {
    this.isEditMode = !!this.data?.user;
    if (this.isEditMode) {
      this.isEditMode && this.form.patchValue({
        firstName: this.data.user.name.split(' ')[0],
        lastName: this.data.user.name.split(' ')[1],
        email: this.data.user.email,
      })
    }
  }

  submitForm() {
    const userData: User = {
      ...this.data?.user,
      name: `${this.form.value.firstName} ${this.form.value.lastName}`,
      email: this.form.value.email || '',
    };

    this.dialogRef.close(userData);
  }
}
