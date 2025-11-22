# Weather Forecast Web App

## Overview
This project is a simple Weather Forecast Web App built using **HTML, CSS, and JavaScript**.  
The user enters a city name, and the app retrieves real-time weather information from the **OpenWeatherMap API**.  
It displays the temperature, weather condition, humidity, and wind speed.  

The goal of this project was to practice DOM manipulation, API calls, functions, and basic front-end structure.

---

## How to Run the Project

### Requirements
- A web browser  
- Internet connection

### Steps
1. Download or clone the repository.  
2. Open the folder **weather-app**.  
3. Double-click **index.html** to open it in your browser.  
4. Type a city name into the search box.  
5. The app will display the weather information on the page.

---

## Repository Structure

| File | Purpose |
|------|---------|
| **index.html** | Contains the webpage layout, input field, button, and sections to display weather data. |
| **style.css** | Provides styling: layout, colors, spacing, fonts, etc. |
| **script.js** | Contains the JavaScript logic: API request, DOM updates, and error handling. |
| **README.md** | Documentation file describing the project. |

---

## Code Walkthrough

### **1. API Request**
In **script.js**, the `fetch()` function is used to call the OpenWeatherMap API using the city entered by the user.  
The API returns JSON that includes:
- temperature  
- weather description  
- humidity  
- wind speed  

These values are extracted and displayed on the page.

### **2. DOM Manipulation**
Values from the API response are inserted into the page using:
- `document.getElementById()`  
- `.innerText` to show temperature, humidity, wind speed, and condition

### **3. Error Handling (Stretch Challenge)**
If:
- the user enters an invalid city, or  
- the API request fails  

…the app displays a friendly error message instead of breaking.

### **4. What I Learned**
- How to use `fetch()` to get data from an API  
- How to update HTML content dynamically  
- How to work with JSON responses  
- How to structure a small web app  
- How to handle errors using `try/catch` or conditional checks  

---

## Main Functions

- **getWeather()** — Fetches weather data from the API  
- **displayWeather()** — Updates the webpage with the weather details  
- **showError()** — Displays an error message when needed  

---

## Useful Websites
- OpenWeatherMap API Docs  
- MDN Web Docs (JavaScript)  
- W3Schools JavaScript Reference  

---

## Video Link  
*(Insert your 4–5 minute video link here)*

---

## Author  
**Giselle López**
