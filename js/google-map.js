var google;
function init() {
  var location = new google.maps.LatLng(28.001, 75.786);
  var map = new google.maps.Map(document.getElementById('map'), {
    zoom: 13,
    center: location,
    scrollwheel: false,
    styles: [{
      featureType: 'administrative.country',
      elementType: 'geometry',
      stylers: [{ visibility: 'simplified' }]
    }]
  });
  new google.maps.Marker({
    position: location,
    map: map,
    title: 'YoungXCode Private Limited — Khetri, Rajasthan'
  });
}
google.maps.event.addDomListener(window, 'load', init);
