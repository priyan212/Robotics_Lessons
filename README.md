# Robotics Lessons

50 interactive robotics lessons for kids and teachers. Start with blinking LEDs, build a robot that follows a line, then use a simulated phone to open a model door.

## Run the course

Download the repository using **Code → Download ZIP**, extract it and open **index.html** in a modern browser. The course works offline. All diagrams, sounds and simulations are built into the page.

Select **All lessons** to search by topic, component or class number. Choose **Teacher guide** for a question to ask, a short demonstration, a challenge and troubleshooting tips.

| Classes | Topics |
| --- | --- |
| 01–10 | LED patterns, sensors, dispensers, motors, Ping Pong and chassis building |
| 11–20 | Switches, keyboard control, line tracking and obstacle sensing |
| 21–30 | Obstacle avoidance, balance, edge detection, fan control, joystick games and keypads |
| 31–40 | Keypad locks, servos, cleaning robots, app design, speech and navigation |
| 41–50 | Practice SOS screen, Bluetooth, voice commands, attendance and visitor alerts |

## Try a lesson

In **Class 34**, try the practice PIN with an empty lane. Bring in a car and try again. Ask the learner to explain why the gate only opens the second time.

1. **Explore** the model and change one input at a time.
2. **Build** the project using the illustrated checklist and connection diagrams.
3. **Code** the behaviour using the example sketch, block plan or control chart.
4. **Quiz** yourself with six questions and feedback.

Progress is stored locally in the browser when available. Moving the file or switching browsers can start a separate progress record.

## Using hardware

The page simulates devices. It does not upload sketches, connect to real Bluetooth devices, use the microphone or send messages. For physical builds, have an adult check the kit, wiring and power requirements. Use paper targets for fire detection exercises and keep gate projects on the tabletop.

## Development

Edit `index.html` directly. It contains the HTML, CSS, JavaScript and SVG artwork. There is no build step or package installation.

Run `node tests/run.cjs` with Node.js 20 or newer to check lesson navigation, build steps, quiz answers and simulation scenarios. The tests use a lightweight DOM stub. Check visual changes separately in a browser.
