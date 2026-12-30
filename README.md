# Second-Order ODE Grapher

Graph displacement, velocity and phase for linear forced oscillators.

[Open the web app](https://surfingcoder.com/apps/second-order-ode-grapher/)

![The app running with its sample input](docs/demo.webp)

## Run locally

Serve the repository with Python 3, then open http://127.0.0.1:8000/ in a current browser.

```sh
python serve.py
```

Start with the provided example. Adjust the controls and select **Update** to recompute. Sliders refresh the result as you move them.

## Method

The optional energy panel graphs kinetic energy, spring potential energy, and their total. Set force and damping to zero to see the conserved total. With positive damping and zero force the total falls over time.

The equation is a·x″ + b·x′ + c·x = F·cos(ωt). The solver converts it to two coupled first-order equations and advances them with fourth-order Runge–Kutta. A phase portrait plots velocity against displacement.

## Verify

Run `node --test check.mjs` with Node.js 22 or newer. The check runs the app’s mathematical regression cases without a browser.

## Frequency response · steady amplitude

Sweep driving frequency relative to the natural frequency. Compare steady amplitude and damping regime. An undamped resonant response is flagged separately.

Run `node --test insight.test.mjs` for additional checks.

![Example of the new controls](docs/study.webp)
