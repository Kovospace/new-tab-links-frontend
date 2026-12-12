import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { LocalizedMarkdownService } from '../content/localized-markdown.service';
import { renderSiteMarkdown } from '../content/site-markdown-renderer';
import { SupportedLanguageCode } from '../i18n/supported-language';
import { ImageVersionStore } from '../images/image-version.store';

/** Where the tour's markdown is served from; it ships in {@code public/content/tour}. */
const TOUR_CONTENT_ROOT = '/content/tour';

/** The tour's file within each language's folder. */
const TOUR_FILE_NAME = 'tour.md';

/** The folder below {@code /images/<language>/} the tour's relatively named images live in. */
const TOUR_IMAGE_FOLDER = 'tour';

/**
 * The tour's written content: one markdown file per language, each {@code ##} heading a stop.
 *
 * <p>The file has no {@code #} title, like the FAQ's: the page's {@code <h1>} is a translation
 * ({@code tour.heading}).</p>
 */
@Injectable({ providedIn: 'root' })
export class TourContentService {
  private readonly localizedMarkdownService = inject(LocalizedMarkdownService);
  private readonly imageVersionStore = inject(ImageVersionStore);

  /**
   * Fetches the tour in the reader's language, or in English until it is translated.
   *
   * @param languageCode the reader's language
   * @returns the tour as HTML
   */
  loadRenderedTour(languageCode: SupportedLanguageCode): Observable<string> {
    return this.localizedMarkdownService
      .loadMarkdown(TOUR_CONTENT_ROOT, TOUR_FILE_NAME, languageCode)
      .pipe(
        map((loaded) =>
          renderSiteMarkdown(loaded.markdown, {
            languageCode: loaded.languageCode,
            imageFolder: TOUR_IMAGE_FOLDER,
            markdownFolder: `${TOUR_CONTENT_ROOT}/${loaded.languageCode}`,
            versionImageUrl: this.imageVersionStore.versionImageUrl,
          }),
        ),
      );
  }
}
