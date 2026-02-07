/* js for calculator*/
 // Mock pollution data for Indian cities
        const cityPollutionData = {
            delhi: {
                lead: 0.08,
                cadmium: 0.006,
                chromium: 0.12,
                mercury: 0.002,
                arsenic: 0.015,
                nickel: 0.035,
                description: "High industrial pollution with elevated lead and chromium levels due to manufacturing and vehicular emissions."
            },
            mumbai: {
                lead: 0.05,
                cadmium: 0.004,
                chromium: 0.08,
                mercury: 0.003,
                arsenic: 0.012,
                nickel: 0.028,
                description: "Coastal city with moderate mercury and cadmium pollution from port activities and industrial runoff."
            },
            chennai: {
                lead: 0.06,
                cadmium: 0.005,
                chromium: 0.09,
                mercury: 0.0025,
                arsenic: 0.013,
                nickel: 0.032,
                description: "Mixed industrial and coastal pollution profile with elevated chromium levels."
            },
            bangalore: {
                lead: 0.04,
                cadmium: 0.003,
                chromium: 0.07,
                mercury: 0.0018,
                arsenic: 0.011,
                nickel: 0.025,
                description: "Tech city with relatively lower pollution but still affected by industrial areas."
            },
            kolkata: {
                lead: 0.07,
                cadmium: 0.0055,
                chromium: 0.11,
                mercury: 0.0022,
                arsenic: 0.014,
                nickel: 0.033,
                description: "Historical industrial city with persistent heavy metal pollution issues."
            },
            hyderabad: {
                lead: 0.055,
                cadmium: 0.0045,
                chromium: 0.085,
                mercury: 0.002,
                arsenic: 0.0125,
                nickel: 0.03,
                description: "Growing city with moderate pollution levels from pharmaceutical and IT industries."
            },
            ahmedabad: {
                lead: 0.065,
                cadmium: 0.0052,
                chromium: 0.095,
                mercury: 0.0021,
                arsenic: 0.0135,
                nickel: 0.031,
                description: "Textile and chemical industry hub with significant heavy metal pollution."
            },
            pune: {
                lead: 0.045,
                cadmium: 0.0035,
                chromium: 0.075,
                mercury: 0.0019,
                arsenic: 0.0115,
                nickel: 0.026,
                description: "Automobile manufacturing center with controlled but present pollution levels."
            },
            jaipur: {
                lead: 0.052,
                cadmium: 0.0042,
                chromium: 0.082,
                mercury: 0.002,
                arsenic: 0.0122,
                nickel: 0.029,
                description: "Tourist city with moderate pollution from local industries and transportation."
            },
            lucknow: {
                lead: 0.058,
                cadmium: 0.0048,
                chromium: 0.088,
                mercury: 0.0023,
                arsenic: 0.0128,
                nickel: 0.0305,
                description: "Capital city with mixed pollution sources from government and private sectors."
            }
        };

        // HPI chart instance
        let hpiChart = null;

        // Update city details when selection changes
        document.getElementById('citySelect').addEventListener('change', function() {
            updateCityDescription(this.value);
        });

        function updateCityDescription(city) {
            // This would update a city description section if needed
        }

        function fillCityData() {
            const city = document.getElementById('citySelect').value;
            if (!city) {
                alert('Please select a city first');
                return;
            }

            const data = cityPollutionData[city];
            document.getElementById('lead').value = data.lead;
            document.getElementById('cadmium').value = data.cadmium;
            document.getElementById('chromium').value = data.chromium;
            document.getElementById('mercury').value = data.mercury;
            document.getElementById('arsenic').value = data.arsenic;
            document.getElementById('nickel').value = data.nickel;
        }

        function calculateHPI() {
            // Get input values
            const lead = parseFloat(document.getElementById('lead').value) || 0;
            const cadmium = parseFloat(document.getElementById('cadmium').value) || 0;
            const chromium = parseFloat(document.getElementById('chromium').value) || 0;
            const mercury = parseFloat(document.getElementById('mercury').value) || 0;
            const arsenic = parseFloat(document.getElementById('arsenic').value) || 0;
            const nickel = parseFloat(document.getElementById('nickel').value) || 0;

            // Validate inputs
            if (lead + cadmium + chromium + mercury + arsenic + nickel === 0) {
                alert('Please enter at least one heavy metal concentration');
                return;
            }

            // Standard permissible limits (mg/L)
            const limits = {
                lead: 0.01,
                cadmium: 0.003,
                chromium: 0.05,
                mercury: 0.001,
                arsenic: 0.01,
                nickel: 0.02
            };

            // Calculate HPI using standard formula: HPI = Σ(Wi * Qi) / ΣWi
            // Where Qi = (Ci / Si) * 100, Wi = 1/Si
            let sumWiQi = 0;
            let sumWi = 0;

            const metals = [
                { name: 'lead', value: lead, limit: limits.lead },
                { name: 'cadmium', value: cadmium, limit: limits.cadmium },
                { name: 'chromium', value: chromium, limit: limits.chromium },
                { name: 'mercury', value: mercury, limit: limits.mercury },
                { name: 'arsenic', value: arsenic, limit: limits.arsenic },
                { name: 'nickel', value: nickel, limit: limits.nickel }
            ];

            metals.forEach(metal => {
                if (metal.value > 0) {
                    const Qi = (metal.value / metal.limit) * 100;
                    const Wi = 1 / metal.limit;
                    sumWiQi += Wi * Qi;
                    sumWi += Wi;
                }
            });

            const hpiScore = sumWiQi / sumWi;

            // Display results
            displayResults(hpiScore);
            updateChart(hpiScore);
        }

        function displayResults(hpiScore) {
            const resultsContainer = document.getElementById('resultsContainer');
            const pollutionStatus = document.getElementById('pollutionStatus');
            const statusText = document.getElementById('statusText');

            let status, color, icon, message;
            
            if (hpiScore <= 50) {
                status = "LOW POLLUTION";
                color = "pollution-low";
                icon = "fa-check-circle";
                message = "Water quality is good. Heavy metal levels are within safe limits.";
            } else if (hpiScore <= 100) {
                status = "MODERATE POLLUTION";
                color = "pollution-moderate";
                icon = "fa-exclamation-triangle";
                message = "Water quality requires monitoring. Some heavy metals approaching limits.";
            } else if (hpiScore <= 150) {
                status = "HIGH POLLUTION";
                color = "pollution-high";
                icon = "fa-exclamation-circle";
                message = "Water quality is poor. Heavy metal levels exceed permissible limits.";
            } else {
                status = "SEVERE POLLUTION";
                color = "pollution-severe";
                icon = "fa-skull-crossbones";
                message = "Water quality is critically poor. Immediate remediation required.";
            }

            resultsContainer.innerHTML = `
                <div class="result-animation">
                    <div class="text-5xl font-bold mb-2">${hpiScore.toFixed(1)}</div>
                    <div class="text-lg font-semibold mb-4 ${color} p-2 rounded">
                        <i class="fas ${icon} mr-2"></i>${status}
                    </div>
                    <div class="text-sm text-gray-400">
                        Heavy Metal Pollution Index Score
                    </div>
                </div>
            `;

            statusText.innerHTML = message;
            pollutionStatus.className = `mt-6 p-4 rounded-lg ${color} ${pollutionStatus.className.split(' ').pop()}`;
            pollutionStatus.classList.remove('hidden');
        }

        function updateChart(hpiScore) {
            const ctx = document.getElementById('hpiChart').getContext('2d');
            
            // Destroy previous chart if it exists
            if (hpiChart) {
                hpiChart.destroy();
            }

            hpiChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['Your HPI Score', 'Good HPI (≤50)', 'Moderate HPI (≤100)', 'High HPI (≤150)'],
                    datasets: [{
                        label: 'HPI Values',
                        data: [hpiScore, 50, 100, 150],
                        backgroundColor: [
                            '#63b3ed',
                            '#10b981',
                            '#f59e0b',
                            '#ef4444'
                        ],
                        borderColor: [
                            '#4299e1',
                            '#059669',
                            '#d97706',
                            '#dc2626'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            display: false
                        },
                        title: {
                            display: true,
                            text: 'HPI Score Comparison',
                            color: '#e2e8f0',
                            font: {
                                size: 16
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: {
                                color: '#4a5568'
                            },
                            ticks: {
                                color: '#e2e8f0'
                            }
                        },
                        x: {
                            grid: {
                                color: '#4a5568'
                            },
                            ticks: {
                                color: '#e2e8f0'
                            }
                        }
                    }
                }
            });
        }

        // Initialize with some default values
        document.addEventListener('DOMContentLoaded', function() {
            // Set default values for demonstration
            document.getElementById('lead').value = 0.05;
            document.getElementById('cadmium').value = 0.004;
            document.getElementById('chromium').value = 0.08;
        });