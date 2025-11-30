document.addEventListener('DOMContentLoaded', () => {
    const loginSection = document.getElementById('login-section');
    const serviceSection = document.getElementById('service-section');
    const queueSection = document.getElementById('queue-section');
    const loginBtn = document.getElementById('login-btn');
    const joinQueueBtn = document.getElementById('join-queue-btn');
    const tokenNumber = document.getElementById('token-number');
    const peopleAhead = document.getElementById('people-ahead');
    const lineSpeed = document.getElementById('line-speed');
    const waitTime = document.getElementById('wait-time');
    const notification = document.getElementById('notification');
    const logoutBtn = document.getElementById('logout-btn');
    const emailInput = document.getElementById('email');
    const notificationToast = document.getElementById('notification-toast');

    loginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (validateEmail(emailInput.value)) {
            showNotification('Email validated successfully!');
            loginSection.classList.add('hidden');
            serviceSection.classList.remove('hidden');
        } else {
            alert('Please enter a valid email address.');
        }
    });

    joinQueueBtn.addEventListener('click', (e) => {
        e.preventDefault();
        serviceSection.classList.add('hidden');
        queueSection.classList.remove('hidden');
        startQueueUpdates();
    });

    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        queueSection.classList.add('hidden');
        loginSection.classList.remove('hidden');
        // Reset queue values
        tokenNumber.textContent = '--';
        peopleAhead.textContent = '--';
        lineSpeed.textContent = '--';
        waitTime.textContent = '--';
    });

    function startQueueUpdates() {
        // Show notification
        notification.classList.remove('hidden');
        setTimeout(() => {
            notification.classList.add('hidden');
        }, 5000);

        // Initial values
        let currentPeopleAhead = Math.floor(Math.random() * 100) + 1;
        tokenNumber.textContent = Math.floor(Math.random() * 1000) + 1;
        peopleAhead.textContent = currentPeopleAhead;
        lineSpeed.textContent = `${(Math.random() * 5 + 1).toFixed(1)} min/person`;
        waitTime.textContent = `${(currentPeopleAhead * (Math.random() * 2 + 1)).toFixed(0)} minutes`;

        // Simulate queue movement
        const queueInterval = setInterval(() => {
            if (currentPeopleAhead > 0) {
                currentPeopleAhead--;
                peopleAhead.textContent = currentPeopleAhead;
                waitTime.textContent = `${(currentPeopleAhead * (Math.random() * 2 + 1)).toFixed(0)} minutes`;
            }
        }, 5000);

        // Stop interval when logging out
        logoutBtn.addEventListener('click', () => {
            clearInterval(queueInterval);
        });
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    function showNotification(message) {
        notificationToast.textContent = message;
        notificationToast.classList.remove('hidden');
        setTimeout(() => {
            notificationToast.classList.add('hidden');
        }, 3000);
    }
});
