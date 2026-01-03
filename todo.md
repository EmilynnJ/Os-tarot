# Project TODO

## Branding & Assets
- [x] Generate mystical tarot app logo
- [x] Update app.config.ts with branding info

## Database & Backend
- [x] Create database schema (persona_configs, readings tables)
- [x] Seed initial persona configuration (v1)
- [x] Implement tarot card engine (draw logic, shuffle, upright/reversed)
- [x] Implement LLM interpretation generation
- [x] Create API endpoints (POST /readings/draw, POST /readings/interpret, GET /readings/:id)

## HeyGen Integration
- [x] Set up HeyGen MCP server connection
- [x] Test avatar video generation with sample text
- [x] Implement avatar render pipeline (non-blocking)
- [x] Handle video generation failures gracefully

## Mobile App UI
- [x] Update theme colors (dark purple gradients, gold accents)
- [x] Create Home Screen (question input, spread selector)
- [x] Create Reading Display Screen (avatar video, cards, interpretation)
- [x] Build tarot card component (visual display)
- [x] Build avatar video player component
- [x] Implement navigation between screens
- [x] Add loading states and error handling
- [x] Test end-to-end user flows

## Testing & Delivery
- [x] Test single card reading flow
- [x] Test three-card spread flow
- [x] Test avatar video playback and replay
- [x] Verify graceful fallback when avatar unavailable
- [x] Create final checkpoint

## Bug Fixes & New Features
- [x] Fix "unable to connect to Oracle" error
- [x] Replace built-in LLM with Hugging Face Kimi k2 thinking model
- [x] Add animated mystic avatar to home screen
- [x] Ensure each reading is personalized based on user's question
- [x] Test end-to-end with new LLM integration

## Avatar Enhancement - Lifelike Speaking Avatar
- [x] Display full-body avatar image (not thumbnail) on home screen
- [x] Display full-body avatar on reading screen
- [x] Generate realistic talking avatar video for reading delivery
- [x] Integrate video avatar that speaks the tarot interpretation
- [x] Add animated speaking effects and typewriter text reveal
- [x] Test complete avatar speaking experience

## HeyGen Video Avatar Integration
- [ ] Configure HeyGen MCP and test connection
- [ ] Upload mystic avatar image to HeyGen
- [ ] Create avatar video generation service
- [ ] Integrate video generation into reading flow
- [ ] Add video player with proper loading states
- [ ] Test complete talking avatar video experience

## Immersive Avatar Experience
- [x] Redesign avatar to fill entire screen (no boxes/frames)
- [x] Create seamless background blend effect
- [x] Position avatar as if looking directly at user
- [x] Make avatar feel present and alive, not like a picture

## Avatar Border Fixes
- [x] Remove all harsh edges and borders around avatar
- [x] Add soft gradient fade-out at edges
- [x] Make avatar blend naturally into cosmic background
- [x] Ensure no visible rectangle/box containing avatar

## Cosmic Background
- [x] Download ethereal cosmic background image
- [x] Integrate background into app screens
- [x] Ensure avatar blends naturally with new background

## Shimmery Avatar Effect
- [x] Remove white overlay from avatar edges
- [x] Add shimmery magical glow effect
- [x] Create animated golden aura around avatar

## Dark Overlay & Vibrant Background
- [x] Remove all white overlays completely
- [x] Add dark shimmery purple/blue overlay
- [x] Increase cosmic background vibrancy and opacity
- [x] Ensure no light/white areas remain

## Deeper Mystical Atmosphere
- [x] Deepen dark overlay with richer purple/violet tones
- [x] Increase shadow intensity
- [x] Add mysterious atmospheric glow effects
- [x] Make overall experience more otherworldly and mystical
