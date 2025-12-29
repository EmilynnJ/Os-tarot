# AI Tarot Reader - Mobile App Design

## Design Philosophy

This mobile app delivers AI-powered tarot readings through a mystical oracle avatar. The design assumes **mobile portrait orientation (9:16)** and **one-handed usage**, following **Apple Human Interface Guidelines** for a native iOS feel.

## Visual Style

- **Color Palette**: Dark ethereal gradients (deep purple to black), gold accents (#D4AF37), restrained pink highlights (#E91E63)
- **Typography**: Elegant serif for headings, clean sans-serif for body text
- **Atmosphere**: Mystical, spiritual, calming - no starfield or galaxy animations
- **Accent Elements**: Soft glows, subtle gradients, velvet textures

## Screen List

### 1. Home Screen (Start Reading)
**Primary Content:**
- Mystical welcome message with oracle avatar preview
- Question input field (multiline text area)
- Spread type selector (single card, three-card spread)
- "Begin Reading" primary button

**Key Functionality:**
- Text input for user's question
- Spread selection toggle/picker
- Validation before proceeding

**Layout:**
- Avatar preview at top (circular frame with glow)
- Question input in center
- Spread selector below
- Large CTA button at bottom

### 2. Reading Display Screen
**Primary Content:**
- Avatar video player (if available)
- Tarot cards displayed visually with positions
- Interpretation text (scrollable)
- Card details (name, position, upright/reversed)

**Key Functionality:**
- Video playback controls (play/pause/replay)
- Scroll through interpretation
- View card meanings
- Option to start new reading

**Layout:**
- Avatar video at top (16:9 aspect ratio)
- Cards row below video (horizontal scroll if needed)
- Interpretation text in scrollable area
- "New Reading" button at bottom

## Key User Flows

### Flow 1: Single Card Reading
1. User opens app → Home Screen
2. User enters question in text field
3. User selects "Single Card" spread
4. User taps "Begin Reading" button
5. App navigates to Reading Display Screen
6. Avatar video loads and plays automatically
7. Single card appears with interpretation text
8. User reads interpretation while video plays
9. User can replay video or start new reading

### Flow 2: Three-Card Reading
1. User opens app → Home Screen
2. User enters question in text field
3. User selects "Three-Card Spread" spread
4. User taps "Begin Reading" button
5. App navigates to Reading Display Screen
6. Avatar video loads and plays automatically
7. Three cards appear (Past, Present, Future positions)
8. User reads interpretation for each card
9. User can replay video or start new reading

### Flow 3: Replay Avatar
1. From Reading Display Screen
2. User taps replay button on video player
3. Video restarts from beginning
4. Interpretation remains visible

## Color Choices

- **Background**: Deep purple gradient (#1A0B2E → #0F0520)
- **Surface**: Dark velvet (#2A1B3D with 40% opacity)
- **Primary (Gold)**: #D4AF37
- **Accent (Pink)**: #E91E63
- **Text Primary**: #FFFFFF
- **Text Secondary**: #B8A4C9
- **Border**: Gold with glow (#D4AF37 with shadow)

## Component Patterns

### Avatar Video Player
- 16:9 aspect ratio
- Rounded corners (16px)
- Gold border with soft glow
- Play/pause/replay controls overlay
- Loading state with mystical spinner

### Tarot Card Component
- Portrait card shape (2:3 aspect ratio)
- Gold border
- Card name below image
- Position label (Past/Present/Future)
- Upright/Reversed indicator

### Question Input
- Multiline text area (3-4 lines)
- Placeholder: "What guidance do you seek?"
- Gold border on focus
- Character limit indicator (optional)

### Spread Selector
- Segmented control or radio buttons
- Options: "Single Card" | "Three-Card Spread"
- Gold highlight for selected option

### Primary Button
- Full-width or centered
- Gold background (#D4AF37)
- Dark text (#0F0520)
- Rounded corners (12px)
- Scale press feedback (0.97)
- Haptic feedback on tap

## Interaction Design

- **Press Feedback**: Scale (0.97) + haptic (light impact) for primary actions
- **Transitions**: Fade in/out (250ms) for screen navigation
- **Video Playback**: Auto-play on load, show controls on tap
- **Scrolling**: Smooth scroll for interpretation text
- **Loading States**: Mystical spinner with gold accent

## Technical Notes

- No authentication or user accounts (anonymous readings)
- Readings stored locally (AsyncStorage) for history
- Avatar video generation via HeyGen (optional, non-blocking)
- Tarot interpretation via backend LLM
- Database stores readings with persona version
- Graceful fallback if avatar video unavailable
