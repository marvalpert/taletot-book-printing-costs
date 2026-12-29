# TaleTot: free picture books and what they cost to print

TaleTot makes a free 20-page picture book with a child's name in it. A parent
answers a few questions, picks one of 18 stories, and downloads a PDF to print.
By Marv Alpert.

- `app/` is TaleTot. Everything runs in the browser, with no server.
- `PRINTING-COSTS.md` compares printers and prices.
- `samples/` has a finished 20-page sample book with a made-up child, Maya.
- `art/` has TaleTot's characters, the care book look, and a made-up test family.
- `tests/` has the browser checks.

## Open it

    python3 -m http.server 8199 --directory app

Then go to http://localhost:8199

Saving the PDF uses Claude's own download feature (`saveBlob` in
`app/js/taletot-pages.js`). Outside Claude, that function needs an ordinary
browser download before the book can be saved.

## Test it

With the server above running, Node, and Playwright installed:

    mkdir -p test-output
    node tests/steps.js
    node tests/photo-privacy.js
    node tests/toddler-stories.js
    node tests/pdf-pages.js
    node tests/walmart-pictures.js

## Printing

The printing page offers two ways: a mailed Walmart 8 x 11 softcover, or print at home free.
"Download my Walmart pictures" saves 22 numbered pictures: 20 inside pages, the back cover and the front cover.

## Characters

`art/test-family/` shows that one family can stay the same from page to page: `cast.png` was
drawn first, and the other three pictures were drawn from it. It is a method test, not the final look.
The look to use is `art/care-book-look.png`. That cast has not been drawn yet, and the app still
uses its original cartoon characters.

## Still to decide or do

- Order one real Walmart book to check the steps, the colors and the final price.
- Redraw the characters in the care book look, one whole family at a time.
- Match story pictures to the words better. The girl has fewer scenes than the boy.
- The words change for toddlers only. Ages 4 to 6 and 7 and up read the same.
