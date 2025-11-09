import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActionConfirmationDialog } from './action-confirmation-dialog';

describe('ActionConfirmationDialog', () => {
  let component: ActionConfirmationDialog;
  let fixture: ComponentFixture<ActionConfirmationDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActionConfirmationDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActionConfirmationDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
