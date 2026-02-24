# TASK 1

Created a new hook for anime search, convert homepage to clinet only.

# TASK 2

GLOBAL CSS:
* Removed focus outlines

HEADER:

* Removed H4 from Site Logo/title from Header
* Removed Home from Header, redundant.
* Added aria-label to menu

HOME PAGE:

* Add aria label to search button, select and input.
* Improved contrast of score bage with black background
* Added alt text to all image covers
* Change the light gray text color to a darker gray.

DETAIL PAGE:

* Update all meta text to darker gray
* Added alt tag for images
* Fixed hierachy issues with h4 and h2, not in chronological order

# TASK 3

* onCompleted and onError is not longer required and created duplicate loading and error management.

* removed and used the hook and incorporate loading, error options.



# For Maintainability

INCOORPORATED

* consistent hooks returns for each

FUTURE

* Next.js (14.2.35) is outdated update to latest
* use of environment variables like the API endpoint
* extract reusable sub-components like Anime Meta Data like Anime title, * Anime Genres
* extract reusable sub-components like loading, error, not found
* each page use the hooks
* for seo change anime detail to use slug instead of id and change it to SSR.

* Future improvements dark mode
* replace img with Image for image optimization