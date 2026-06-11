 //!------------------------------------------------- Music -------------------------------------------------//
const musicPlayer = document.getElementById('musicPlayer');
const playBtn = document.getElementById('playBtn');
const audio = document.getElementById('audio');

playBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        musicPlayer.classList.add('playing');
    } else {
        audio.pause();
        musicPlayer.classList.remove('playing');
    }
});

audio.addEventListener('ended', () => {
    musicPlayer.classList.remove('playing');
});

//!------------------------------------------------- Calendar-Time -------------------------------------------------//
const targetDate = new Date("September 12, 2026 00:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
        document.getElementById("cd-d").innerText = "00";
        document.getElementById("cd-h").innerText = "00";
        document.getElementById("cd-m").innerText = "00";
        document.getElementById("cd-s").innerText = "00";
        clearInterval(timer);
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("cd-d").innerText = String(days).padStart(2, "0");
    document.getElementById("cd-h").innerText = String(hours).padStart(2, "0");
    document.getElementById("cd-m").innerText = String(minutes).padStart(2, "0");
    document.getElementById("cd-s").innerText = String(seconds).padStart(2, "0");
}

updateCountdown();
const timer = setInterval(updateCountdown, 1000);

//!------------------------------------------------- Telegram-Form -------------------------------------------------//

const TELEGRAM_TOKEN = '8912928176:AAFVGVEkZpUFAOnHTr1oxBgAUTZnW0O9XhI';
const CHAT_ID = '6532491544';

const comeLabels = {
  come: 'Келемін ✅',
  family: 'Отбасыммен келемін 👨‍👩‍👧',
  'wont-go': 'Өкінішке орай, келе алмаймын ❌'
};

document.querySelector('.invitation-form').addEventListener('submit', async function (e) {
  e.preventDefault();

  const name = document.getElementById('username').value.trim();
  const comeValue = document.querySelector('input[name="come"]:checked')?.value;

  if (!name) {
    alert('Есіміңізді енгізіңіз');
    return;
  }
  if (!comeValue) {
    alert('Жауап таңдаңыз');
    return;
  }

  const text =
    `🎉 *Жаңа жауап келді!*\n\n` +
    `👤 *Аты:* ${name}\n` +
    `📌 *Жауабы:* ${comeLabels[comeValue]}`;

  try {
    const res = await fetch(`https://api.telegram.org/bot${"8912928176:AAFVGVEkZpUFAOnHTr1oxBgAUTZnW0O9XhI"}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: text,
        parse_mode: 'Markdown'
      })
    });

    const data = await res.json();

    if (data.ok) {
      // Успех — покажите пользователю подтверждение
      document.querySelector('.invitation-form').innerHTML =
        `<p style="font-size:20px; color:rgb(70,32,7);">Рахмет! Жауабыңыз қабылданды 🎊</p>`;
    } else {
      alert('Қате болды. Қайталап көріңіз.');
    }
  } catch (err) {
    alert('Байланыс қатесі. Интернет байланысын тексеріңіз.');
  }
});

//!------------------------------------------------- Stars -------------------------------------------------//


const SECTIONS = ['.header', '.photo', '.dress-code', '.events', '.footer']; // ваши секции

   function createStars(section) {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = `
      position: absolute; top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none; z-index: 0;
    `;
    section.style.position = 'relative';
    section.style.overflow = 'hidden';
    section.prepend(canvas);

    const ctx = canvas.getContext('2d');
    let stars = [];
    let animId;

    function resize() {
      canvas.width = section.offsetWidth;
      canvas.height = section.offsetHeight;
    }

    function initStars() {
      const count = Math.floor((canvas.width * canvas.height) / 6000);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.01 + 0.003,
        phase: Math.random() * Math.PI * 2,
        color: ['255,220,160', '255,255,220', '220,200,255'][Math.floor(Math.random() * 3)],
        vx: (Math.random() - 0.5) * 0.25,  // скорость по X
        vy: (Math.random() - 0.5) * 0.15   // скорость по Y (чуть медленнее)
      }));
    }

    function draw(t) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach(s => {
        // Движение
        s.x += s.vx;
        s.y += s.vy;

        // Выход за края — появляется с противоположной стороны
        if (s.x < -5) s.x = canvas.width + 5;
        if (s.x > canvas.width + 5) s.x = -5;
        if (s.y < -5) s.y = canvas.height + 5;
        if (s.y > canvas.height + 5) s.y = -5;

        // Мерцание
        s.alpha = 0.2 + 0.8 * Math.abs(Math.sin(t * s.speed + s.phase));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${s.alpha})`;
        ctx.fill();

        // Крест-блеск для крупных звёзд
        if (s.r > 1.2) {
          ctx.strokeStyle = `rgba(${s.color}, ${s.alpha * 0.5})`;
          ctx.lineWidth = 0.5;
          const len = s.r * 3;
          ctx.beginPath();
          ctx.moveTo(s.x - len, s.y); ctx.lineTo(s.x + len, s.y);
          ctx.moveTo(s.x, s.y - len); ctx.lineTo(s.x, s.y + len);
          ctx.stroke();
        }
      });
      animId = requestAnimationFrame(draw);
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          resize();
          initStars();
          animId = requestAnimationFrame(draw);
        } else {
          cancelAnimationFrame(animId);
        }
      });
    }, { threshold: 0.1 });

    observer.observe(section);
    window.addEventListener('resize', () => { resize(); initStars(); });
  }

  document.addEventListener('DOMContentLoaded', () => {
    SECTIONS.forEach(sel => {
      document.querySelectorAll(sel).forEach(createStars);
    });
  });

  //!------------------------------------------------- Animation -------------------------------------------------//

document.addEventListener("DOMContentLoaded", () => {

	const elements = [...document.querySelectorAll(`
		h1,
		h2,
		h3,
		p,
		a,
		button,
		img,
		.photo__item,
		.events__item,
		.calendar__list,
		.calendar-date__list,
		.invitation-form,
		.geolocation__link,
		.drees-code__box
	`)].filter(el =>
		!el.classList.contains("guests__bg") &&
		!el.classList.contains("photo__bg") &&
		!el.classList.contains("dress-code__bg") &&
		!el.classList.contains("invitation__bg")
	);

	const effects = [
		"reveal-left",
		"reveal-right",
		"reveal-up",
		"reveal-scale"
	];

elements.forEach((el, index) => {

	if (el.classList.contains("geolocation__img")) {
		return;
	}

	el.classList.add("reveal");

	const effect = effects[index % effects.length];
	el.classList.add(effect);

	el.style.transitionDelay = `${(index % 5) * 0.15}s`;

});

	const observer = new IntersectionObserver((entries) => {

		entries.forEach(entry => {

			if (entry.isIntersecting) {

				entry.target.classList.add("show");
				observer.unobserve(entry.target);

			}

		});

	}, {
		threshold: 0.15
	});

	elements.forEach(el => observer.observe(el));

});

const geoImg = document.querySelector(".geolocation__img");

if (geoImg) {

	const geoObserver = new IntersectionObserver((entries) => {

		entries.forEach(entry => {

			if (entry.isIntersecting) {

				entry.target.classList.add("show");
				geoObserver.unobserve(entry.target);

			}

		});

	}, {
		threshold: 0.05
	});

	geoObserver.observe(geoImg);

}