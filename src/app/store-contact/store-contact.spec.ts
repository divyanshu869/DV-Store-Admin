import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StoreContact } from './store-contact';

describe('StoreContact', () => {
  let component: StoreContact;
  let fixture: ComponentFixture<StoreContact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoreContact],
    }).compileComponents();

    fixture = TestBed.createComponent(StoreContact);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
