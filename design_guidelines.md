# Design Guidelines: Plataforma de Geração de Atividades de Matemática

## Design Approach
**System-Based Approach:** Material Design principles adapted for educational productivity, emphasizing clarity, efficiency, and professional presentation suitable for teachers.

**Key Principles:**
- Clarity over decoration: Every element serves a functional purpose
- Consistent patterns: Predictable interactions reduce cognitive load
- Professional aesthetic: Educator-focused, not consumer-flashy
- Information hierarchy: Clear visual structure for complex data

## Typography System

**Font Stack:** Google Fonts - Inter (UI) + JetBrains Mono (code/JSON)

**Hierarchy:**
- **Page Titles:** text-2xl (24px) font-semibold
- **Section Headers:** text-xl (20px) font-semibold
- **Card Titles:** text-lg (18px) font-medium
- **Body Text:** text-base (16px) font-normal
- **Labels/Meta:** text-sm (14px) font-medium
- **JSON Display:** JetBrains Mono, text-sm

**Portuguese Optimization:** Generous line-height (leading-relaxed) for readability

## Layout System

**Spacing Units:** Tailwind 2, 4, 6, 8, 12, 16 units
- Consistent padding: p-6 for cards, p-4 for compact elements
- Section margins: mb-8 between major sections
- Element spacing: gap-4 for grids, space-y-6 for stacked content

**Container Strategy:**
- Dashboard: max-w-7xl mx-auto
- Chat interface: max-w-4xl mx-auto
- Modal/Preview: max-w-3xl

**Grid Patterns:**
- Saved assignments: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Assignment metadata: grid-cols-2 gap-4

## Core Components

### Navigation
**Top Bar:** Fixed, full-width with subtle shadow
- Logo/Brand (left)
- Navigation links: "Início", "Minhas Atividades", "Biblioteca"
- User profile dropdown (right)
- Height: h-16

### Chat Interface
**Layout:** Two-column on desktop (md:grid-cols-[1fr,2fr])
- Left: Conversation history (scrollable list)
- Right: Active chat + assignment preview

**Message Bubbles:**
- Teacher messages: bg-blue-50, rounded-lg, p-4, ml-auto, max-w-[80%]
- AI responses: bg-gray-50, rounded-lg, p-4, mr-auto, max-w-[80%]
- Timestamps: text-xs text-gray-500

**Input Area:** Fixed bottom, textarea with send button
- Placeholder: "Descreva a atividade que deseja criar..."
- Auto-expanding textarea (max 5 lines)

### Assignment Cards
**Structure:** Rounded shadow cards (rounded-lg shadow-sm border)
- Header: Title + grade level badge
- Body: Metadata grid (Tema, Unidade Temática, Tempo, etc.)
- Footer: Action buttons (Visualizar, Editar, Exportar, Deletar)

**Badges:** Small rounded labels for grade levels
- rounded-full px-3 py-1 text-xs font-medium
- Different background tints for education levels

### Assignment Viewer
**Modal/Side Panel:** Full-height overlay
- Header: Title, close button, export options
- Body: Tabbed interface
  - Tab 1: "Visualização" (formatted preview)
  - Tab 2: "JSON" (code view with syntax highlighting)
  - Tab 3: "Gabarito" (answer key)
- Footer: Action buttons

### Forms & Inputs
**Text Inputs:** border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500
**Select Menus:** Same styling as text inputs
**Buttons Primary:** bg-blue-600 hover:bg-blue-700 text-white rounded-md px-6 py-2.5 font-medium
**Buttons Secondary:** border border-gray-300 hover:bg-gray-50 rounded-md px-6 py-2.5

### Data Display
**JSON Viewer:** Pre-formatted code block
- bg-gray-900 text-gray-100 (dark theme for code)
- Syntax highlighting via library
- Copy button (top-right)
- Scrollable with max-height

**Metadata Lists:** Key-value pairs in grid
- Labels: font-medium text-gray-600
- Values: text-gray-900

## Authentication Pages

**Login Screen:** Centered card on gradient background
- max-w-md card with logo, welcome message
- Replit Auth buttons stacked vertically
- Professional, welcoming tone in Portuguese

## Dashboard/Home

**Layout:** Welcome header + quick actions + recent activities
- Welcome banner: "Olá, [Nome do Professor]!" with greeting
- Quick create button (prominent, centered)
- Recent assignments grid below
- Empty states with helpful illustrations and copy

## Icons
**Library:** Heroicons (outline for navigation, solid for actions)
- Chat: ChatBubbleLeftRightIcon
- Library: BookOpenIcon
- Export: ArrowDownTrayIcon
- Create: PlusCircleIcon
- Edit: PencilSquareIcon

## Images
**Hero/Marketing:** None (utility app, not marketing site)
**Empty States:** Simple SVG illustrations
- Empty library: Books/folder illustration
- No chat history: Chat bubble illustration
**User Avatars:** Circular, fallback to initials with colored background

## Responsive Behavior
- Mobile: Single column, hamburger menu, full-width chat
- Tablet: Hybrid layout, sidebar collapses
- Desktop: Full two/three column layouts with persistent navigation

## State Management
**Loading:** Skeleton screens for content areas, spinner for actions
**Success:** Toast notifications (top-right, auto-dismiss)
**Errors:** Inline validation messages, error toasts
**Empty States:** Centered message + illustration + CTA