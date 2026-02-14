// script.js

// Function to handle button click events
function selectOption(option) {
    // Check which option was clicked
    if (option === 'yes') {
        // Flash rainbow colors
        flashRainbowColors(function() {
            document.getElementById('question').style.display = 'none'; // Hide the question
            displayGifHeart(); // Display the GIF-2026-02-14-15-38-25.gif
        });
    } else if (option === 'no') {
        // Change text on the "No" button to "You sure?"
        document.getElementById('no-button').innerText = 'You sure?'; 
        // Increase font size of "Yes" button
        var yesButton = document.getElementById('yes-button');
        var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 2; // Increase font size
        yesButton.style.fontSize = newSize + 'px';
    } else {
        // If neither "Yes" nor "No" was clicked, show an alert message
        alert('Invalid option!');
    }
}

// Function to flash rainbow colors and then execute a callback function
function flashRainbowColors(callback) {
    var colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    var i = 0;
    var interval = setInterval(function() {
        document.body.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 200);
    setTimeout(function() {
        clearInterval(interval);
        document.body.style.backgroundColor = '';
        if (callback) {
            callback();
        }
    }, 2000);
}

// Function to display the first GIF initially
function displayGif() {
    var imageContainer = document.getElementById('image-container');
    var gifImage = new Image();
    gifImage.src = 'GIF-2026-02-14-14-54-51.gif';
    gifImage.alt = 'GIF';
    gifImage.onload = function() {
        imageContainer.appendChild(gifImage);
    };
}

// Function to display the second GIF
function displayGifHeart() {
    document.getElementById('image-container').innerHTML = '';
    var imageContainer = document.getElementById('image-container');
    var gifHeartImage = new Image();
    gifHeartImage.src = 'GIF-2026-02-14-15-38-25.gif';
    gifHeartImage.alt = 'GIF Heart';
    gifHeartImage.onload = function() {
        imageContainer.appendChild(gifHeartImage);
        document.getElementById('options').style.display = 'none';
    };
}

// Display the first GIF initially
displayGif();