import { TestBed } from '@angular/core/testing';
import { TripPlannerService } from '../../core/services/trip-planner.service';
import { TripSearchComponent } from './trip-search.component';
import { By } from '@angular/platform-browser';
import { NgModel } from '@angular/forms';

describe('TripSearchComponent', () => {
  beforeEach(async () => TestBed.configureTestingModule({ imports: [TripSearchComponent] }).compileComponents());

  it('builds all 36 hour choices and emits a copied search', () => {
    const fixture = TestBed.createComponent(TripSearchComponent);
    const component = fixture.componentInstance;
    component.search = new TripPlannerService().getDefaultSearch();
    const emitted: unknown[] = [];
    component.plan.subscribe((value) => emitted.push(value));
    component.submit();
    expect(component.hourOptions).toHaveLength(36);
    expect(component.hourOptions[0].label).toBe('1 hour');
    expect(component.hourOptions[1].label).toBe('2 hours');
    expect(emitted).toHaveLength(1);
    expect(emitted[0]).not.toBe(component.search);
  });

  it('uses location and keeps age inputs aligned with child count', () => {
    const component = TestBed.createComponent(TripSearchComponent).componentInstance;
    component.search = { ...new TripPlannerService().getDefaultSearch(), origin: 'Boston' };
    component.useCurrentLocation();
    expect(component.search.origin).toBe('Current location');
    component.updateChildren(3);
    expect(component.search.ages).toEqual([8, 8, 8]);
    component.updateChildren(null);
    expect(component.search.children).toBe(0);
    expect(component.search.ages).toEqual([]);
  });

  it('renders the complete trip form', () => {
    const fixture = TestBed.createComponent(TripSearchComponent);
    fixture.componentInstance.search = new TripPlannerService().getDefaultSearch();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('p-inputnumber')).toHaveLength(2);
    expect(fixture.nativeElement.textContent).toContain('Find my trip');
  });

  it('wires the interactive template controls to the search model', async () => {
    const fixture = TestBed.createComponent(TripSearchComponent);
    const component = fixture.componentInstance;
    component.search = { ...new TripPlannerService().getDefaultSearch(), origin: 'Boston' };
    const emitted: unknown[] = [];
    component.plan.subscribe((value) => emitted.push(value));
    fixture.detectChanges();

    (fixture.nativeElement.querySelector('label button') as HTMLButtonElement).click();
    fixture.detectChanges();
    const updateModel = (name: string, value: unknown) => {
      const model = fixture.debugElement.queryAll(By.directive(NgModel)).map((item) => item.injector.get(NgModel)).find((item) => item.name === name);
      expect(model).toBeTruthy();
      model!.update.emit(value);
    };
    updateModel('origin', 'New York, NY');
    updateModel('destination', 'Surprise me');
    updateModel('age-0', 10);
    updateModel('adults', 4);
    updateModel('children', 0);
    updateModel('hours', 12);
    fixture.debugElement.query(By.css('form')).triggerEventHandler('ngSubmit', null);
    expect(component.search.origin).toBe('New York, NY');
    expect(component.search.adults).toBe(4);
    expect(component.search.children).toBe(0);
    expect(component.search.hours).toBe(12);
    expect(emitted).toHaveLength(1);
  });

  it('hides child ages when the party has no children', () => {
    const fixture = TestBed.createComponent(TripSearchComponent);
    fixture.componentInstance.search = { ...new TripPlannerService().getDefaultSearch(), children: 0, ages: [] };
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.ages')).toBeNull();
  });
});
