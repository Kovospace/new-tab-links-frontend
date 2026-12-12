import { Injectable, computed, inject } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { TranslationService } from '../../core/i18n/translation.service';
import { TourContentService } from '../../core/tour/tour-content.service';

/** Where the tour page stands. */
type TourPageState =
  | { readonly kind: 'LOADING' }
  | { readonly kind: 'SHOWN'; readonly html: string }
  | { readonly kind: 'FAILED' };

const LOADING: TourPageState = { kind: 'LOADING' };

/** State behind the tour page: the tour's text, following the reader's language. */
@Injectable()
export class TourPageViewModel {
  private readonly tourContentService = inject(TourContentService);
  private readonly translationService = inject(TranslationService);

  /** The page's state, following the language; a newer request cancels an older one. */
  private readonly state = toSignal(
    toObservable(this.translationService.currentLanguageCode).pipe(
      switchMap((languageCode) =>
        this.tourContentService.loadRenderedTour(languageCode).pipe(
          map((html): TourPageState => ({ kind: 'SHOWN', html })),
          catchError(() => of<TourPageState>({ kind: 'FAILED' })),
          startWith(LOADING),
        ),
      ),
    ),
    { initialValue: LOADING },
  );

  /** Whether the tour is still being fetched. */
  readonly isLoading = computed<boolean>(() => this.state().kind === 'LOADING');

  /** The tour, rendered, or empty until there is one. */
  readonly renderedHtml = computed<string>(() => {
    const state = this.state();
    return state.kind === 'SHOWN' ? state.html : '';
  });

  /** Why no tour is shown, in the reader's language, or empty while one is or may yet be. */
  readonly failureMessage = computed<string>(() =>
    this.state().kind === 'FAILED' ? this.translationService.translate('tour.loadFailed') : '',
  );
}
