angular.module('healthApp', [])
    .controller('HealthController', ['$scope', '$timeout', function($scope, $timeout) {
        var ctrl = this;

        // Initial data
        ctrl.healthIndex = 68;
        ctrl.hospitalBeds = 2.7;
        ctrl.doctorsPerThousand = 1.6;
        ctrl.safeWater = 74;

        ctrl.healthTips = [
            "Wash hands regularly with soap",
            "Ensure safe drinking water at home",
            "Get vaccinated against preventable diseases",
            "Support mental health awareness",
            "Exercise 30 mins daily"
        ];

        // Chart data
        ctrl.chartLabels = ['Heart Disease', 'Mental Health', 'Diabetes', 'Air Pollution', 'Infectious Diseases'];
        ctrl.chartData = [32, 28, 24, 35, 22];

        let myChart = null;

        // Function to draw chart
        function drawChart() {
            const ctx = document.getElementById('healthChart').getContext('2d');
            if (myChart) {
                myChart.destroy();
            }
            myChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ctrl.chartLabels,
                    datasets: [{
                        label: 'Affected Population (%)',
                        data: ctrl.chartData,
                        backgroundColor: ['#e74c3c', '#f39c12', '#2ecc71', '#3498db', '#9b59b6'],
                        borderRadius: 8
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 50,
                            title: { display: true, text: 'Percentage (%)' }
                        }
                    }
                }
            });
        }

        // Refresh data with random realistic values
        ctrl.refreshData = function() {
            ctrl.healthIndex = Math.floor(Math.random() * (85 - 60 + 1) + 60);
            ctrl.hospitalBeds = (Math.random() * (4.0 - 1.5) + 1.5).toFixed(1);
            ctrl.doctorsPerThousand = (Math.random() * (3.0 - 1.0) + 1.0).toFixed(1);
            ctrl.safeWater = Math.floor(Math.random() * (95 - 65 + 1) + 65);
            
            // Update chart data
            ctrl.chartData = ctrl.chartData.map(() => Math.floor(Math.random() * 45) + 15);
            
            // Update tips randomly
            const newTips = [
                "Promote plant-based meals once a week",
                "Avoid tobacco and limit alcohol",
                "Regular health check-ups save lives",
                "Reduce air pollution exposure",
                "Support universal health coverage",
                "Practice stress management",
                "Stay physically active daily"
            ];
            ctrl.healthTips = newTips.sort(() => 0.5 - Math.random()).slice(0, 5);
            
            drawChart();
        };

        // Watch for data changes to redraw chart
        $scope.$watch('ctrl.chartData', function() {
            if (document.getElementById('healthChart')) {
                drawChart();
            }
        });

        // Initial chart draw with slight delay for DOM ready
        $timeout(function() {
            drawChart();
        }, 100);
    }]);