// Initialize and add the map
function initMap() {
    // The location of Annapolis
    const annapolis = { lat: 38.9784, lng: -76.4922 };

    // The map, centered at Annapolis
    const map = new google.maps.Map(document.getElementById("map"), {
        zoom: 15,
        center: annapolis,
    });

    // The route for the Santa Run
    const santaRunPath = [
        { lat: 38.9767, lng: -76.4883 }, // City Dock
        { lat: 38.9784, lng: -76.4922 }, // Main Street
        { lat: 38.9788, lng: -76.4944 }, // Church Circle
        { lat: 38.9782, lng: -76.4939 }, // State Circle
        { lat: 38.9775, lng: -76.4915 }, // Francis Street
        { lat: 38.9767, lng: -76.4883 }, // City Dock
    ];

    const santaRunPolyline = new google.maps.Polyline({
        path: santaRunPath,
        geodesic: true,
        strokeColor: "#FF0000",
        strokeOpacity: 1.0,
        strokeWeight: 2,
    });

    santaRunPolyline.setMap(map);

    const startMarker = new google.maps.Marker({
        position: santaRunPath[0],
        map: map,
        title: "Start",
    });

    const endMarker = new google.maps.Marker({
        position: santaRunPath[santaRunPath.length - 1],
        map: map,
        title: "End",
    });
}
