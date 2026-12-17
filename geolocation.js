function getLocation() {

    const locationText = document.getElementById("location");

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(

            function (position) {

                let latitude = position.coords.latitude;
                let longitude = position.coords.longitude;

                locationText.innerHTML =
                    "Latitude: " + latitude + "<br>" +
                    "Longitude: " + longitude;

            },
            function (error) {
                locationText.innerHTML =
                    "Unable to get your location. Please allow permission.";

            }
        );
    } else {

        locationText.innerHTML =
            "Geolocation is not supported by your browser.";

    }
}