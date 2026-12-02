/**
 * Customer testimonials.
 *
 * This file is intentionally empty. CampusCreatives does not publish customer
 * reviews it has not received.
 *
 * To add a real testimonial, append an object like this:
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
 * The homepage will automatically switch from the "Our Commitment" section to
 * a testimonial carousel once at least one entry exists here. Nothing else
 * needs to change.
 */

export const testimonials = []

export function hasTestimonials() {
  return testimonials.length > 0
}
