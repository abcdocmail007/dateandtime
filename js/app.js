function updateDateTime() {
            const now = new Date();

            const date = now.toLocaleDateString('en-BN', {
                day: '2-digit',
                month: 'long',
                year: 'numeric'
            });

            const time = now.toLocaleTimeString('en-BN', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
            });
                document.getElementById("dateTime").innerHTML =
                `Date: ${date} Time: ${time}`;
        }
         // Update every second
        setInterval(updateDateTime, 1000);

        // Initial call
        updateDateTime();