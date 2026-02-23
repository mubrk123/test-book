## Packages
framer-motion | For native-like mobile page transitions and gesture animations
canvas-confetti | For celebration effects upon completing a quiz
@types/canvas-confetti | Types for canvas-confetti
lucide-react | Icons for the mobile bottom navigation and UI

## Notes
- App is designed with a strict mobile-first max-width container on desktop to simulate a mobile app experience.
- The PDF upload endpoint `/api/process-pdf` expects a POST request. The frontend sends a dummy FormData to trigger the mock processing.
- Uses 100dvh for proper mobile browser height handling.
