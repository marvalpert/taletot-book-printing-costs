# TaleTot: free picture books and what they cost to print

TaleTot makes a free 20-page picture book with a child's name in it. A parent
answers a few questions, picks one of 16 stories, and downloads a PDF to print.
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

## Still to decide or do

- Change the printing page to three choices: home, Staples (recommended), Walmart. Remove Snapfish.
- Redraw the characters in the care book look, one whole family at a time.
- Match story pictures to the words better. The girl has fewer scenes than the boy.
- The words change for toddlers only. Ages 4 to 6 and 7 and up read the same.
