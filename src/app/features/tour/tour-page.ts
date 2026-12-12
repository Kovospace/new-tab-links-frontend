import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { RenderedMarkdown } from '../../shared/content/rendered-markdown/rendered-markdown';
import { TourPageViewModel } from './tour-page.view-model';

/**
 * The walkthrough of what the extension does, opened by "Take the tour" on the home page and from
 * the header: from the first screen after the install to finding a page lost in time, each stop
 * ending with the tips that cover it in detail.
 *
 * <p>The stops are a markdown file per language; how they look is {@link RenderedMarkdown}'s.</p>
 */
@Component({
  selector: 'app-tour-page',
  imports: [TranslatePipe, RenderedMarkdown],
  providers: [TourPageViewModel],
  templateUrl: './tour-page.html',
  styleUrl: './tour-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TourPage {
  /** State of the page. */
  protected readonly viewModel = inject(TourPageViewModel);
}
