// ===============================
// Gestion des onglets
// ===============================
document.querySelectorAll('.tab-btn').forEach(button => {
    button.addEventListener('click', () => {
        // Retirer la classe active de tous les boutons et contenus
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        
        // Ajouter la classe active au bouton cliqué
        button.classList.add('active');
        
        // Afficher le contenu correspondant
        const tabId = button.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// ===============================
// HORLOGE
// ===============================
function updateClock() {
    const now = new Date();
    
    // Heure française (UTC + 1)
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    document.getElementById('clock-time').textContent = `${hours}:${minutes}:${seconds}`;
    
    // Afficher la date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = now.toLocaleDateString('fr-FR', options);
    document.getElementById('clock-date').textContent = dateStr;
}

// Mettre à jour l'horloge chaque seconde
setInterval(updateClock, 1000);
updateClock(); // Appel initial

// ===============================
// MINUTEUR
// ===============================
let timerInterval = null;
let timerSeconds = 0;
let timerRunning = false;

const timerHoursInput = document.getElementById('timer-hours');
const timerMinutesInput = document.getElementById('timer-minutes');
const timerSecondsInput = document.getElementById('timer-seconds');
const timerDisplay = document.getElementById('timer-display');
const timerStartBtn = document.getElementById('timer-start');
const timerResetBtn = document.getElementById('timer-reset');

// Gestion des flèches
document.querySelectorAll('.arrow-btn').forEach(button => {
    button.addEventListener('click', () => {
        if (timerRunning) return;
        
        const unit = button.getAttribute('data-unit');
        const action = button.getAttribute('data-action');
        const input = document.getElementById(`timer-${unit}`);
        let value = parseInt(input.value) || 0;
        
        if (action === 'up') {
            value++;
            if (unit === 'hours' && value > 23) value = 0;
            if ((unit === 'minutes' || unit === 'seconds') && value > 59) value = 0;
        } else {
            value--;
            if (value < 0) {
                if (unit === 'hours') value = 23;
                if (unit === 'minutes' || unit === 'seconds') value = 59;
            }
        }
        
        input.value = value;
        updateTimerDisplay();
    });
});

// Gestion des inputs
[timerHoursInput, timerMinutesInput, timerSecondsInput].forEach(input => {
    input.addEventListener('input', () => {
        if (!timerRunning) {
            updateTimerDisplay();
        }
    });
});

function updateTimerDisplay() {
    const hours = parseInt(timerHoursInput.value) || 0;
    const minutes = parseInt(timerMinutesInput.value) || 0;
    const seconds = parseInt(timerSecondsInput.value) || 0;
    
    timerSeconds = hours * 3600 + minutes * 60 + seconds;
    displayTimer(timerSeconds);
}

function displayTimer(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    timerDisplay.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

timerStartBtn.addEventListener('click', () => {
    if (timerRunning) {
        // Arrêter le minuteur
        clearInterval(timerInterval);
        timerRunning = false;
        timerStartBtn.textContent = 'Démarrer';
    } else {
        // Démarrer le minuteur
        if (timerSeconds === 0) {
            updateTimerDisplay();
        }
        
        if (timerSeconds > 0) {
            timerRunning = true;
            timerStartBtn.textContent = 'Arrêter';
            
            timerInterval = setInterval(() => {
                timerSeconds--;
                displayTimer(timerSeconds);
                
                if (timerSeconds === 0) {
                    clearInterval(timerInterval);
                    timerRunning = false;
                    timerStartBtn.textContent = 'Démarrer';
                    showAlert('⏲️ Minuteur terminé', 'Le temps est écoulé !');
                }
            }, 1000);
        }
    }
});

timerResetBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerRunning = false;
    timerSeconds = 0;
    timerHoursInput.value = 0;
    timerMinutesInput.value = 0;
    timerSecondsInput.value = 0;
    displayTimer(0);
    timerStartBtn.textContent = 'Démarrer';
});

// ===============================
// CHRONOMÈTRE
// ===============================
let stopwatchInterval = null;
let stopwatchMilliseconds = 0;
let stopwatchRunning = false;

const stopwatchDisplay = document.getElementById('stopwatch-display');
const stopwatchStartBtn = document.getElementById('stopwatch-start');
const stopwatchLapBtn = document.getElementById('stopwatch-lap');
const stopwatchResetBtn = document.getElementById('stopwatch-reset');
const lapsList = document.getElementById('laps');

function displayStopwatch(ms) {
    const hours = Math.floor(ms / 3600000);
    const minutes = Math.floor((ms % 3600000) / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = ms % 1000;
    
    stopwatchDisplay.textContent = 
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(milliseconds).padStart(3, '0')}`;
}

stopwatchStartBtn.addEventListener('click', () => {
    if (stopwatchRunning) {
        // Arrêter
        clearInterval(stopwatchInterval);
        stopwatchRunning = false;
        stopwatchStartBtn.textContent = 'Démarrer';
    } else {
        // Démarrer
        stopwatchRunning = true;
        stopwatchStartBtn.textContent = 'Arrêter';
        
        const startTime = Date.now() - stopwatchMilliseconds;
        
        stopwatchInterval = setInterval(() => {
            stopwatchMilliseconds = Date.now() - startTime;
            displayStopwatch(stopwatchMilliseconds);
        }, 10);
    }
});

stopwatchLapBtn.addEventListener('click', () => {
    if (stopwatchRunning) {
        const lapTime = stopwatchDisplay.textContent;
        const lapNumber = lapsList.children.length + 1;
        
        const li = document.createElement('li');
        li.innerHTML = `<strong>Tour ${lapNumber}</strong> <span>${lapTime}</span>`;
        lapsList.insertBefore(li, lapsList.firstChild);
    }
});

stopwatchResetBtn.addEventListener('click', () => {
    clearInterval(stopwatchInterval);
    stopwatchRunning = false;
    stopwatchMilliseconds = 0;
    displayStopwatch(0);
    stopwatchStartBtn.textContent = 'Démarrer';
    lapsList.innerHTML = '';
});

// ===============================
// RÉVEIL
// ===============================
let alarms = [];

const alarmTimeInput = document.getElementById('alarm-time');
const alarmMessageInput = document.getElementById('alarm-message');
const alarmAddBtn = document.getElementById('alarm-add');
const alarmsList = document.getElementById('alarms');

function addAlarm() {
    const time = alarmTimeInput.value;
    const message = alarmMessageInput.value.trim();
    
    if (!time) {
        alert('Veuillez entrer une heure pour l\'alarme');
        return;
    }
    
    if (!message) {
        alert('Veuillez entrer un message pour l\'alarme');
        return;
    }
    
    const alarm = {
        id: Date.now(),
        time: time,
        message: message,
        triggered: false
    };
    
    alarms.push(alarm);
    renderAlarms();
    
    // Réinitialiser les champs
    alarmTimeInput.value = '';
    alarmMessageInput.value = '';
}

function deleteAlarm(id) {
    alarms = alarms.filter(alarm => alarm.id !== id);
    renderAlarms();
}

function renderAlarms() {
    alarmsList.innerHTML = '';
    
    if (alarms.length === 0) {
        alarmsList.innerHTML = '<li style="text-align: center; color: #999;">Aucune alarme programmée</li>';
        return;
    }
    
    alarms.forEach(alarm => {
        const li = document.createElement('li');
        li.className = 'alarm-item';
        
        const now = new Date();
        const [hours, minutes] = alarm.time.split(':').map(Number);
        const alarmDate = new Date();
        alarmDate.setHours(hours, minutes, 0, 0);
        
        let status = '';
        let statusClass = '';
        
        if (alarm.triggered || alarmDate < now) {
            status = '⏰ Passée';
            statusClass = 'passed';
            li.classList.add('passed');
        } else {
            const diff = alarmDate - now;
            const hoursLeft = Math.floor(diff / 3600000);
            const minutesLeft = Math.floor((diff % 3600000) / 60000);
            
            if (hoursLeft > 0) {
                status = `⏳ Dans ${hoursLeft}h ${minutesLeft}min`;
            } else {
                status = `⏳ Dans ${minutesLeft}min`;
            }
            statusClass = 'upcoming';
        }
        
        li.innerHTML = `
            <div class="alarm-info">
                <div class="alarm-time-display">${alarm.time}</div>
                <div class="alarm-message-display">${alarm.message}</div>
                <div class="alarm-status ${statusClass}">${status}</div>
            </div>
            <button class="btn-delete" onclick="deleteAlarm(${alarm.id})">Supprimer</button>
        `;
        
        alarmsList.appendChild(li);
    });
}

alarmAddBtn.addEventListener('click', addAlarm);

// Vérifier les alarmes toutes les secondes
setInterval(() => {
    const now = new Date();
    const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    alarms.forEach(alarm => {
        if (!alarm.triggered && alarm.time === currentTime) {
            alarm.triggered = true;
            showAlert('🔔 Alarme', alarm.message);
            renderAlarms();
        }
    });
    
    // Mettre à jour l'affichage toutes les minutes
    if (now.getSeconds() === 0) {
        renderAlarms();
    }
}, 1000);

// ===============================
// Système d'alerte
// ===============================
const alertOverlay = document.getElementById('alert-overlay');
const alertTitle = document.getElementById('alert-title');
const alertMessage = document.getElementById('alert-message');
const alertCloseBtn = document.getElementById('alert-close');

function showAlert(title, message) {
    alertTitle.textContent = title;
    alertMessage.textContent = message;
    alertOverlay.classList.add('show');
}

function hideAlert() {
    alertOverlay.classList.remove('show');
}

alertCloseBtn.addEventListener('click', hideAlert);
alertOverlay.addEventListener('click', (e) => {
    if (e.target === alertOverlay) {
        hideAlert();
    }
});

// Rendre les fonctions accessibles globalement pour les boutons
window.deleteAlarm = deleteAlarm;

// Initialisation
displayTimer(0);
displayStopwatch(0);
renderAlarms();
