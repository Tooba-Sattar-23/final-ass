// step02
// Example: Alert on button click
document.querySelector('.btn-primary').addEventListener('click', () => {
  alert("You clicked 'Try SmartBite'");
});

document.querySelector('.btn-outline').addEventListener('click', () => {
  alert("You clicked 'Explore Solutions'");
});


const canvas = document.getElementById('chart');
const ctx = canvas.getContext('2d');
const statCard = document.getElementById('statCard');

const points = [20, 40, 30, 50, 45, 35, 40];

function drawLineChart() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  ctx.strokeStyle = '#ff6a6a';
  ctx.lineWidth = 2;

  for (let i = 0; i < points.length; i++) {
    const x = (i / (points.length - 1)) * canvas.width;
    const y = canvas.height - points[i];
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }

  ctx.stroke();
}

statCard.addEventListener('mouseenter', drawLineChart);
 
// step 03 

  document.querySelector('.cta-btn').addEventListener('click', () => {
    alert("Redirecting to Smart-Canteen...");
    // window.location.href = "your-link.html";
  });


  // project card
const typingText = document.getElementById("typing");
const text = "My Projects";
let i = 0;

function type() {
  if (i < text.length) {
    typingText.innerHTML += text.charAt(i);
    i++;
    setTimeout(type, 100);
  }
}

document.addEventListener("DOMContentLoaded", type);


// step 05



    document.getElementById("contactForm").addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;

      if (!name || !email) {
        alert("❗ Please fill in both Name and Email.");
        return;
      }

      if (!emailPattern.test(email)) {
        alert("❗ Please enter a valid email address.");
        return;
      }

      alert("✅ Thank you! Your message has been sent.");
      this.reset(); // Clears the form
    });
