# Annapolis Santa Run

This project displays a festive Santa Run route through downtown Annapolis on an interactive Google Map.

## Setup

1.  **Get a Google Maps API Key:**
    *   Go to the [Google Cloud Console](https://console.cloud.google.com/).
    *   Create a new project.
    *   Enable the "Maps JavaScript API".
    *   Go to "Credentials" and create a new API key.
    *   **Important:** For security, restrict your API key to your specific domain or IP address.

2.  **Add the API Key:**
    *   Open the `index.html` file.
    *   Find the line that says:
        ```html
        <script async defer src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap">
        ```
    *   Replace `YOUR_API_KEY` with your actual Google Maps API key.

## Usage

1.  Save the changes to `index.html`.
2.  Open the `index.html` file in your web browser.

The map will load, displaying the Annapolis Santa Run route.
