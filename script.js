// Inicializar el mapa en Burgos
var map = L.map('map').setView([40.36964194274502, -4.24335715879908], 6);
var marker = L.marker([42.420527798636854, -3.1902454112319245]).addTo(map)
    .bindPopup('<b>Plaza Mayor de Belorado</b>')
    .openPopup();

// Añadir la capa de OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);


// Base de datos local de monumentos
var monumentos = {
    "Catedral de Burgos": {
        lat: 42.3408, lon: -3.70447,
        descripcion: "La Catedral de Burgos es una obra maestra del gótico español y Patrimonio de la Humanidad por la UNESCO."
    },
    "Acueducto de Segovia": {
        lat: 40.9481, lon: -4.1184,
        descripcion: "El Acueducto de Segovia es una obra maestra de la ingeniería romana con más de 2.000 años de historia."
    },
    "Catedral de Ávila": {
        lat: 40.6566, lon: -4.6812,
        descripcion: "La Catedral de Ávila es una fortaleza gótica integrada en la muralla de la ciudad."
    },
    "Catedral de León": {
        lat: 42.5987, lon: -5.5671,
        descripcion: "La Catedral de León destaca por sus impresionantes vidrieras góticas."
    },
    "Universidad de Salamanca": {
        lat: 40.9618, lon: -5.6695,
        descripcion: "La Universidad de Salamanca es una de las más antiguas de Europa."
    },
    "Monasterio de San Juan de Duero, Soria": {
        lat: 41.7633, lon: -2.4596,
        descripcion: "El monasterio destaca por sus arcos de influencia románica y oriental."
    },
    "Plaza Mayor de Valladolid": {
        lat: 41.6529, lon: -4.7284,
        descripcion: "La Plaza Mayor de Valladolid es un modelo para muchas plazas mayores de España."
    },
    "Catedral de Zamora": {
        lat: 41.5033, lon: -5.7446,
        descripcion: "La Catedral de Zamora es un referente del románico con un cimborrio único."
    },
    "Catedral de Palencia": {
        lat: 42.0095, lon: -4.5284,
        descripcion: "La Catedral de Palencia es conocida como la Bella Desconocida del gótico español."
    }


};

function searchLocation() {
    var address = document.getElementById('address').value.trim();

    if (address === "") {
        alert("Por favor, introduce una dirección.");
        return;
    }

    // Si la ubicación está en la base de datos, usamos sus coordenadas y descripción
    if (monumentos[address]) {
        var monumento = monumentos[address];

        map.setView([monumento.lat, monumento.lon], 15);

        L.marker([lat, lon]).addTo(map)
            .bindPopup(`<b>${address}</b><br>Ubicación encontrada, pero no tenemos información detallada.`)
            .openPopup();

        document.getElementById('info').innerHTML = `<h3>${address}</h3><p>${monumento.descripcion}</p>`;

    } 
    else {
        // Si no está en la base de datos, buscamos en OpenStreetMap
        fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${address}`)
            .then(response => response.json())
            .then(data => {
                if (data.length > 0) {
                    var lat = parseFloat(data[0].lat);
                    var lon = parseFloat(data[0].lon);

                    map.setView([lat, lon], 15);
                    
                    L.marker([lat, lon]).addTo(map)
                        .bindPopup(`<b>${address}</b><br>Ubicación encontrada, pero no tenemos información detallada.`)
                        .openPopup();

                    document.getElementById('info').innerHTML = `<h3>${address}</h3><p>No hay información disponible sobre este lugar.</p>`;
                } else {
                    alert('Ubicación no encontrada.');
                }
            })
            .catch(error => {
                console.error("Error en la búsqueda:", error);
                alert("Hubo un problema con la búsqueda.");
            });
    }
}
