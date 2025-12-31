const locations = [
            {
                name: "Kaziranga National Park",
                lat: 26.5775,
                lng: 93.1711,
                category: "park",
                description: "A UNESCO World Heritage Site famed for the one-horned rhinoceros and diverse wildlife.",
                image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=400&h=300&fit=crop"
            },
            {
                name: "Kamakhya Temple (Guwahati)",
                lat: 26.1668,
                lng: 91.7056,
                category: "landmark",
                description: "An ancient Shakti Peetha temple dedicated to Goddess Kamakhya, perched atop Nilachal Hill.",
                image: "https://images.unsplash.com/photo-1568515387631-8b650bbcdb90?w=400&h=300&fit=crop"
            },
            {
                name: "Majuli Island",
                lat: 26.9564,
                lng: 94.1450,
                category: "landmark",
                description: "World's largest art museum and historic monument in Paris. Home to thousands of works including the Mona Lisa.",
                image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400&h=300&fit=crop"
            },
            {
                name: "Manas National Park",
                lat: 26.6590,
                lng: 90.9698,
                category: "park",
                description: "Michelin-starred restaurant located on the second floor of the Eiffel Tower, offering French haute cuisine.",
                image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop"
            },
            {
                name: "Fat Belly",
                lat: 26.1721,
                lng: 91.7523,
                category: "landmark",
                description: "Famous clock tower in London, officially known as Elizabeth Tower. An iconic symbol of the United Kingdom.",
                image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&h=300&fit=crop"
            },
            {
                name: "Sivasagar (Ahom Kingdom’s historical capital)",
                lat: 26.9844,
                lng: 94.6371,
                category: "landmark",
                description: "Known for its Ahom-era monuments like Rang Ghar, Talatal Ghar, and Sivadol temples 🏰",
                image: "https://images.unsplash.com/photo-1580994194501-9f0ea40d752f?w=400&h=300&fit=crop"
            },
            {
                name: "Haflong (Hill Station of Assam)",
                lat: 25.1640,
                lng: 93.0170,
                category: "landmark",
                description: "The only hill station in Assam — famous for its lakes, hills, and scenic views ⛰️",
                image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=300&fit=crop"
            },
            {
                name: "Dibru-Saikhowa National Park (Tinsukia District)",
                lat: 27.6000,
                lng: 95.3333,
                category: "park",
                description: "A biodiversity hotspot with feral horses, migratory birds, and riverine forests 🐎🦜",
                image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop"
            }
        ];

        const map = L.map('map').setView([48.8584, 2.2945], 4);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(map);

        const categoryIcons = {
            restaurant: '🍽️',
            park: '🌳',
            museum: '🏛️',
            landmark: '🏰'
        };

        const markers = [];
        let currentCategory = 'all';

        function createCustomIcon(category) {
            return L.divIcon({
                className: 'custom-icon',
                html: `<div class="marker-icon" style="display: flex; align-items: center; justify-content: center; font-size: 16px;">${categoryIcons[category] || '📍'}</div>`,
                iconSize: [30, 30],
                iconAnchor: [15, 15]
            });
        }

        function createMarkers() {
            markers.forEach(marker => map.removeLayer(marker.marker));
            markers.length = 0;

            locations.forEach(location => {
                if (currentCategory === 'all' || location.category === currentCategory) {
                    const marker = L.marker([location.lat, location.lng], {
                        icon: createCustomIcon(location.category)
                    }).addTo(map);

                    const popupContent = `
                        <div class="popup-content">
                            <h3>${location.name}</h3>
                            <img src="${location.image}" alt="${location.name}">
                            <p>${location.description}</p>
                            <span class="category">${location.category.charAt(0).toUpperCase() + location.category.slice(1)}</span>
                        </div>
                    `;

                    marker.bindPopup(popupContent, {
                        maxWidth: 300,
                        className: 'custom-popup'
                    });

                    marker.on('click', function() {
                        this.getElement().classList.add('marker-bounce');
                        setTimeout(() => {
                            this.getElement().classList.remove('marker-bounce');
                        }, 600);
                    });

                    markers.push({ marker, location });
                }
            });
        }

        createMarkers();

        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentCategory = this.dataset.category;
                createMarkers();
                document.getElementById('noResults').style.display = 'none';
            });
        });

        function searchLocation() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
            
            if (!searchTerm) return;

            const found = locations.find(loc => 
                loc.name.toLowerCase().includes(searchTerm) || 
                loc.category.toLowerCase().includes(searchTerm) ||
                loc.description.toLowerCase().includes(searchTerm)
            );

            if (found) {
                map.setView([found.lat, found.lng], 15);
                
                const foundMarker = markers.find(m => m.location.name === found.name);
                if (foundMarker) {
                    foundMarker.marker.openPopup();
                    foundMarker.marker.getElement().classList.add('marker-bounce');
                    setTimeout(() => {
                        foundMarker.marker.getElement().classList.remove('marker-bounce');
                    }, 600);
                }
                document.getElementById('noResults').style.display = 'none';
            } else {
                document.getElementById('noResults').style.display = 'block';
                setTimeout(() => {
                    document.getElementById('noResults').style.display = 'none';
                }, 3000);
            }
        }

        document.getElementById('searchBtn').addEventListener('click', searchLocation);
        document.getElementById('searchInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchLocation();
            }
        });

        document.getElementById('locateBtn').addEventListener('click', function() {
            if ('geolocation' in navigator) {
                this.textContent = '📍 Locating...';
                this.disabled = true;
                
                navigator.geolocation.getCurrentPosition(
                    position => {
                        const { latitude, longitude } = position.coords;
                        map.setView([latitude, longitude], 13);
                        
                        L.marker([latitude, longitude], {
                            icon: L.divIcon({
                                className: 'custom-icon',
                                html: '<div class="marker-icon" style="display: flex; align-items: center; justify-content: center; font-size: 16px; background-color: #28a745;">📍</div>',
                                iconSize: [30, 30],
                                iconAnchor: [15, 15]
                            })
                        }).addTo(map).bindPopup('<b>You are here!</b>').openPopup();
                        
                        this.textContent = '📍 My Location';
                        this.disabled = false;
                    },
                    error => {
                        alert('Unable to retrieve your location. Please enable location services.');
                        this.textContent = '📍 My Location';
                        this.disabled = false;
                    }
                );
            } else {
                alert('Geolocation is not supported by your browser.');
            }
        });

        document.getElementById('searchInput').addEventListener('input', function() {
            if (!this.value.trim()) {
                document.getElementById('noResults').style.display = 'none';
            }
        });