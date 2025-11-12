# Habit Gauges

A real-time habit tracking timer app with beautiful color gradients that help you visualize your progress.

## Features

- **Real-time Tracking**: Track multiple habits simultaneously with live hour counters
- **Visual Feedback**: Color gradients that change based on progress:
  - **GOOD habits** (e.g., No Sugar): Start RED → transition through YELLOW → turn GREEN after threshold
  - **BAD habits** (e.g., No Water): Start GREEN → transition through YELLOW → turn RED after threshold
- **Default Categories**: Pre-configured with common habits:
  - No Sugar (24h threshold)
  - No Carbs (12h threshold)
  - No Food (16h threshold)
  - No Water (3h threshold)
- **Custom Habits**: Add your own habits with custom names, types, and thresholds
- **Local Storage**: Your progress is saved automatically and persists across sessions
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open your browser to the URL shown in the terminal (typically http://localhost:5173)

### Build for Production

```bash
npm run build
npm run preview
```

## How It Works

### Habit Types

**GOOD Habits** - When abstaining is positive (e.g., avoiding sugar):
- Timer starts at 0 and counts up
- Color starts RED (just reset)
- Gradually transitions to YELLOW
- Turns GREEN after reaching your threshold
- Shows "GREAT!" when you've achieved your goal

**BAD Habits** - When you need to do something regularly (e.g., drinking water):
- Timer starts at 0 and counts up
- Color starts GREEN (recently done)
- Gradually transitions to YELLOW as time passes
- Turns RED after reaching threshold (warning!)
- Shows "CRITICAL!" when you've waited too long

### Using the App

1. **View Your Habits**: Each habit card shows:
   - Habit name
   - Current elapsed time
   - Status text (e.g., "GREAT!", "All good", "Warning")
   - Threshold setting
   - Reset button

2. **Reset a Habit**: Click "Reset Timer" when you break the habit (for GOOD) or complete the action (for BAD)

3. **Add New Habits**: Click "+ Add New Habit" and configure:
   - Name (e.g., "No Coffee")
   - Type (GOOD or BAD)
   - Threshold in hours

4. **Delete Habits**: Click the × button on any habit card

5. **Reset All**: Use "Reset to Defaults" to clear everything and restore default habits

## Technologies

- React 19 with TypeScript
- Vite for fast builds
- Tailwind CSS v4 for styling and gradients
- Local Storage API for persistence

## License

MIT
