import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';

describe('Home', () => {
  const observed: Element[] = [];

  class FakeObserver {
    observe(el: Element) {
      observed.push(el);
    }
    unobserve() {}
    disconnect() {}
  }

  beforeEach(() => {
    observed.length = 0;
    vi.stubGlobal('IntersectionObserver', FakeObserver);
    TestBed.configureTestingModule({ imports: [Home], providers: [provideRouter([])] });
  });

  afterEach(() => vi.stubGlobal('IntersectionObserver', undefined));

  it('observes its own sections every time it is created', async () => {
    for (let visit = 0; visit < 2; visit++) {
      observed.length = 0;
      const fixture = TestBed.createComponent(Home);
      await fixture.whenStable();
      const sections = fixture.nativeElement.querySelectorAll('.reveal');

      expect(sections.length).toBeGreaterThan(0);
      expect(observed).toEqual([...sections]);
      fixture.destroy();
    }
  });
});
