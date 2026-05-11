# Student Search UI

## About

This is a small project where a list of students is shown in card format, and you can search for a student by name. It mainly focuses on using JavaScript concepts like `map()` and `filter()` and connecting them with the UI.

## What it does

* Shows all students when the page loads
* Displays each student in a separate card
* Lets you search by name using a button
* Updates the UI based on the search result

## Tech used

* HTML
* CSS
* JavaScript

## Files

* `index.html` → basic structure (navbar, search box, container)
* `style.css` → styling for layout and cards
* `script.js` → logic for rendering and searching

## How it works

* Student data is stored in an array in JavaScript
* A function (`renderData`) creates cards using `map()`
* When the page loads, all students are shown
* When you click the search button:

  * it takes the input value
  * filters the array using `filter()`
  * updates the cards on screen

## HOW TO RUN   

### Option 1 

1. Open the folder in VS Code
2. Install Live Server extension
3. Right-click `index.html`
4. Click "Open with Live Server"



## Possible improvements

* Add a clear/reset search button
* Show message when no results are found
* Add more filters (like by sport)
* Improve card design

## Summary

This project is mainly for practice — it helps in understanding how data, logic, and UI connect together using JavaScript.
