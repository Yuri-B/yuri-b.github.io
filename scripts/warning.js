
function warning() {
  // start and delegate everything here
  // more awesome stuff to come.. like integration with PornHub, Camsluts, Chaturbate, 4Chan and kittens.
  // load stuff when the DOM has loaded!!!
  
  const blockedCountries = ['RU', 'CN', 'KP', 'PK', 'IN', 'IL']; // ISO 3166-1 alpha-2 country codes

  fetch('https://ipapi.co')
    .then(response => response.json())
    .then(data => {
      if (blockedCountries.includes(data.country_code)) {
        throw new Error("Read this at your own risk. This article presents ideas that may be banned in your country.");
      }
    })
    .catch(error => {
      console.log('Geolocation check failed:');
    });
  
}

warning()
