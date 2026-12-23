import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Publications } from './publications';

describe('Publications', () => {
  let component: Publications;
  let fixture: ComponentFixture<Publications>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Publications],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Publications);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
