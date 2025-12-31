document.addEventListener('DOMContentLoaded', () => {
    // Set the target date to January 1st of next year
    const currentYear = new Date().getFullYear();
    const nextYear = currentYear + 1;
    const newYearTime = new Date(`January 01 ${nextYear} 00:00:00`);
    
    // Update the year in the display
    document.getElementById('year').textContent = nextYear;
    
    // Update the countdown every second
    const countdown = setInterval(() => {
        const currentTime = new Date();
        const diff = newYearTime - currentTime;
        
        // If countdown is over
        if (diff < 0) {
            clearInterval(countdown);
            document.querySelector('.countdown').innerHTML = 
                '<div style="font-size: 3rem; color: #ffd700;">Happy New Year!</div>';
            return;
        }
        
        // Calculate time units
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        // Update the display
        document.getElementById('days').textContent = formatTime(days);
        document.getElementById('hours').textContent = formatTime(hours);
        document.getElementById('minutes').textContent = formatTime(minutes);
        document.getElementById('seconds').textContent = formatTime(seconds);
        
    }, 1000);
    
    // Helper function to format time with leading zeros
    function formatTime(time) {
        return time < 10 ? `0${time}` : time;
    }
    
    // Add animation class to time boxes on load
    setTimeout(() => {
        const timeBoxes = document.querySelectorAll('.time-box');
        timeBoxes.forEach((box, index) => {
            setTimeout(() => {
                box.style.opacity = '1';
                box.style.transform = 'translateY(0)';
            }, 100 * index);
        });
    }, 500);
});
