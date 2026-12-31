# ⏱️ JavaScript Countdown Timer

A small **countdown timer** for the browser. A big `MM:SS` display sits on a round card and counts down from **05:00**. Press **Play** to start, **Pause** to stop. At `00:00` you get a **"Time is up!"** alert and the timer goes back to its starting time.

Plain **HTML, CSS and JavaScript**. No build step, no framework, no dependencies.

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1C.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Dependencies-0-brightgreen.svg?style=for-the-badge" alt="No dependencies">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [How to Use](#-how-to-use)
- [Getting Started](#️-getting-started)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Contributing](#-contributing)
- [License](#-license)
- [Connect with Me](#-connect-with-me)

## 🚀 Features

- ⏳ **Countdown in `MM:SS`**: starts at 05:00 and ticks down once a second.
- ▶️ **Play / Pause**: start, stop and continue from where you left off. Pressing Play twice never runs two timers at once.
- 🔔 **Time's-up alert**: the display shows `00:00`, then a browser alert says "Time is up!".
- 🔁 **Auto reset**: after the alert the timer returns to its starting time, ready for the next round.
- 🔢 **Steady digits**: a monospace font with tabular numbers, so the display does not jump while counting.
- 📱 **Responsive**: the round card shrinks on screens narrower than 450 px.
- 🔒 **Fully offline**: no external requests, nothing is stored or sent.

## 👀 Screenshots

| Ready (05:00) | Running |
| :---: | :---: |
| ![Timer ready at 05:00](./screenshots/desktop.png) | ![Timer counting down](./screenshots/running.png) |

| Paused | Time is up (00:00) |
| :---: | :---: |
| ![Timer paused](./screenshots/paused.png) | ![Timer reached 00:00](./screenshots/time-up.png) |

| Mobile |
| :---: |
| <img src="./screenshots/mobile.png" alt="Mobile view" width="260"> |

## 🕹 How to Use

1. Open the page. The display shows **05:00**.
2. Click **Play** to start the countdown.
3. Click **Pause** to stop it. Click **Play** again to continue from the same time.
4. When the timer reaches **00:00**, an alert says **"Time is up!"**. Close it and the display goes back to 05:00.

### Change the starting time

The starting time is read from the markup. Edit the value in `index.html`:

```html
<h1 id="time">05:00</h1>
```

Use `MM:SS`. Minutes are limited to 0–60 and seconds to 0–59. A starting time of `00:00` does nothing when you press Play.

## 🛠️ Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Iqbolshoh/javascript-countdown-timer.git
cd javascript-countdown-timer
```

### 2️⃣ Run it

Open `index.html` in a browser. It works straight from disk (`file://`).

Or serve the folder over HTTP:

```bash
python3 -m http.server 8000
# then open http://127.0.0.1:8000/
```

Any static host works too (GitHub Pages, Netlify, nginx…).

## 📂 Project Structure

```
javascript-countdown-timer/
├── index.html           # Markup: the time display and the Pause / Play buttons
├── favicon.ico
├── src/
│   ├── css/
│   │   └── styles.css   # Round card, display, buttons and the 450 px breakpoint
│   └── js/
│       └── script.js    # Countdown logic: playTime(), pauseTime(), Time() tick, reset
├── screenshots/         # Pictures used in this README
├── LICENSE
└── README.md
```

## 🖥 Tech Stack

- **HTML5** for the markup
- **CSS3** (flexbox, media query) for the layout
- **Vanilla JavaScript** (`setInterval`, DOM) for the countdown

## 🤝 Contributing

Contributions are welcome! A few ideas:

- inputs to set the minutes and seconds without editing the HTML;
- a **Reset** button;
- a sound or a page-title flash instead of the blocking `alert`;
- a circular progress ring around the card.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-idea`.
3. Commit your changes, push and open a pull request.

## 📜 License

This project is open-source and available under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
