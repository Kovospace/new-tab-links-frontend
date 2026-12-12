import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { TourContentService } from '@app/core/tour/tour-content.service';

/** The tour in the reader's language, its pictures and tip links resolved from where it sits. */
describe('TourContentService', () => {
  let service: TourContentService;
  let httpTestingController: HttpTestingController;
  let html: string | undefined;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(TourContentService);
    httpTestingController = TestBed.inject(HttpTestingController);
    html = undefined;
  });

  afterEach(() => httpTestingController.verify());

  it('resolves pictures and tip links written as paths from the file', () => {
    service.loadRenderedTour('sk').subscribe((rendered) => (html = rendered));
    httpTestingController
      .expectOne('/content/tour/sk/tour.md')
      .flush(
        '## 1. Prvý krok\n\n![Plocha](../../../images/sk/tour/spaces_1x.webp)\n\n' +
          '- [Plochy](../../tips/sk/discover-workspaces.md)',
      );

    expect(html).toContain('<h2>1. Prvý krok</h2>');
    expect(html).toContain('/images/sk/tour/spaces_1x.webp');
    expect(html).toContain('/images/sk/tour/spaces_3x.webp');
    expect(html).toContain('href="/sk/tips/discover-workspaces"');
  });

  it('falls back to the English tour when it is not translated', () => {
    service.loadRenderedTour('sk').subscribe((rendered) => (html = rendered));
    httpTestingController
      .expectOne('/content/tour/sk/tour.md')
      .flush('', { status: 404, statusText: 'Not Found' });
    httpTestingController.expectOne('/content/tour/en/tour.md').flush('## 1. First stop');

    expect(html).toContain('<h2>1. First stop</h2>');
  });
});
