/* Client reviews, in their own words. `short` is a contiguous extract of `text`,
   for the line beside the pricing cards. */
export interface Review {
  company: string
  text: string
  short: string
}

export const REVIEWS: Review[] = [
  {
    company: 'Informed Decisions',
    text: 'We couldn’t recommend William highly enough. He supported our new business with some software issues we couldn’t resolve. He quickly identified the problem, explained the solution and carried it out in no time. His calm demeanor also makes a difference & everything is now running as it should.',
    short: 'He quickly identified the problem, explained the solution and carried it out in no time.',
  },
]
