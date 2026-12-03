/**
 * Customer testimonials.
 *
 * This file is intentionally empty. CampusCreatives does not publish customer
 * reviews it has not received.
 *
 * There are three genuine reviews waiting to be published. Until their exact
 * wording, names and roles are confirmed, the homepage keeps showing the
 * "Our Commitment" section, which stands in for testimonials and is entirely
 * honest.
 *
 * To publish a real testimonial, append an object like this:
 *
 *   {
 *     quote: 'The exact words the customer gave you.',
 *     name: 'Customer Name',
 *     role: 'Role, Business',
 *     rating: 5,                       // optional, 1–5
 *     service: 'Business Website Development',  // optional
 *     project: 'business-website-development',  // optional service slug
 *   }
 *
 * The homepage switches from the "Our Commitment" section to the testimonial
 * grid automatically as soon as one entry exists here. The grid is responsive
 * and holds three reviews side by side on a wide screen, one per row on a
 * phone. Nothing else needs to change.
 *
 * Please paste the review exactly as it was written. Do not tidy the wording
 * and do not add a rating the customer did not give.
 */

export const testimonials = []

export function hasTestimonials() {
  return testimonials.length > 0
}
