import { demoUrl } from '../site';

/**
 * Hero text. Edit these lines to change what the homepage hero says.
 *
 * - `line` is the first part of the headline (navy, or white in dark mode).
 *   Its first word opens the film very large, then the rest of the line joins it.
 * - `highlight` is the second part, in blue. Its words land one by one.
 *   Leave it as '' to have a single-colour headline.
 * - Keep the whole headline short (about 6 words) so it fits on one line on
 *   laptops; on phones it wraps on its own.
 * - The buttons accept any link. `newTab: true` opens the link in a new tab.
 */
export const heroContent = {
  line: 'Your practice,',
  highlight: 'minus the busywork.',
  /**
   * Phones only: after the intro, the blue part keeps retyping itself through
   * these lines, like a typewriter. Start with the same words as `highlight`.
   * Only list things the app really does.
   */
  rotating: ['minus the busywork.', 'minus the paperwork.', 'minus the missed recalls.', 'minus the phone tag.'],
  primary: { label: 'Book a demo', href: demoUrl, newTab: true },
  secondary: { label: 'See it in action', href: '#platform', newTab: false },
  /** Read by screen readers in place of the animation. */
  filmDescription:
    'Animated tour of the Aku Optics app on an iPad: the dashboard, diary, live queue, patient records, recalls, AI front desk, dispensing, lab orders and takings.',
};
