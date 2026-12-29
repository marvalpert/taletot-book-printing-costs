# TaleTot: free picture books and what they cost to print

TaleTot makes a free 20-page picture book with a child's name in it. A parent
answers a few questions, picks one of 18 stories, and downloads a PDF to print.
By Marv Alpert. Live at https://caregiversinfo.com/kidsbook/

- `app/` is the TaleTot 4 preview, copied December 29, 2026. It matches the live 4.9 code, except that the
  pictures are packed into `app/pics/` and it allows 50 books a day instead of 1.
- `samples/` shows every page of three finished books, with made-up children.
- `PRINTING-COSTS.md` compares printers and prices.
- `art/cast/` has the cast sheets. The rest of `art/` is older drawings the app does not use.
- `tests/every-book.js` builds every story with every child.

Older versions of the app are in this repository's history.

## The people

23 children, 3 animals, and moms, dads, grandmas, grandpas, brothers and sisters from many
backgrounds. Each child was painted once in ten poses, and pages are put together from those
paintings. So a child is the same child on every page, and nothing is redrawn.

Marv's cast sheets are the reference for how everyone looks. Use these people, and do not redraw
or replace them:

- `art/cast/18-families.jpg`: 18 families, each with seven children ages 2 to 8, a teen, an aunt or
  uncle, Mom, Dad, Grandma and Grandpa.
- `art/cast/7-families.jpg`: 7 more families, with children ages 2 and 5, parents and grandparents.
- `art/cast/32-more-backgrounds.jpg`: a girl and a boy from each of 32 more backgrounds, made from the app's own pictures.
- `art/cast/story-stars.jpg`: the 23 children who can star in a book, and Bunny, Bear and Owl.

## Open it

    python3 -m http.server 8199 --directory app

Then go to http://localhost:8199

## Test it

With the server running, Node, and Playwright installed:

    node tests/every-book.js

## Printing

The printing page offers a mailed Walmart 8 x 11 softcover, or print at home free. Every book has
20 pages. The Walmart download has 22 pictures: 20 inside pages, the back cover and the front cover.

## Still to do

- Order one real Walmart book to check the steps, the colors and the final price.
- Some pictures are not exact. In the dentist story, the child stands beside the chair.
