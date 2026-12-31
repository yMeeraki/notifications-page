# Notifications Page: Figma Design Specification

**Reference frames:** Desktop (1440 × 991), Mobile (375 × 901), and Active States

## Read This First

Colours were sampled from JPG files and dimensions were estimated visually and by pixel position. Treat all measurements as approximate (±2px, with minor HEX variations). Only screenshot dimensions are exact.

If the challenge starter includes a style guide or asset folder, its colours, fonts, and images take priority over this document.

---

## 1. Overall Design

A light, flat, card-based notification list with generous spacing, one navy accent, and a red unread indicator.

- **Desktop:** A single white card centred on a very pale page background.
- **Mobile:** The card and shadow disappear. Content sits on a white background, edge to edge, with 16px side margins.

### Visual Hierarchy

1. Header containing the page title, unread count, and action button.
2. Vertical notification list.
3. Unread notifications with a tinted background and red dot.
4. Read notifications with a plain white background.

There is no navigation bar, footer, form, input field, or separate icon set.

No tablet design was supplied.

---

## 2. Design Tokens

### 2.1 Colours

All values are estimated.

| Token | HEX | Usage |
|---|---|---|
| color/bg/page | #F9FAFE | Desktop page |
| color/bg/surface | #FFFFFF | Card and mobile page |
| color/bg/unread | #F7F9FD | Unread notification rows |
| color/bg/hover | #E5EFF9 | Message hover |
| color/text/strong | #0C0F16 | Title and names |
| color/text/body | #5C616A | Sentences and Mark all |
| color/text/post | #565A63 | Post titles |
| color/text/muted | #93979E | Timestamps |
| color/brand/navy | #053380 | Count badge |
| color/text/link | #051F4C | Group names and hover text |
| color/status/unread | #FF5250 | Unread indicator |
| color/border/subtle | #E3E6E9 | Message box border |

**Colour observation:** Navy text appears darker when sampled because of anti-aliasing. It may use the same colour as the count badge. Compare visually.

### 2.2 Typography

The typeface visually resembles **Plus Jakarta Sans** (Google Fonts). This identification is not confirmed.

Letter spacing is 0. Text is left-aligned, with no text transformations.

| Style | Weight | Desktop Size / Line Height | Mobile Size / Line Height |
|---|---:|---:|---:|
| Title (H1) | 800 | 24px / 30px | 20px / 25px |
| Badge | 800 | 16px / 20px | 16px / 20px |
| Name, post, group | 800 | 16px / 23px | 14px / 18px |
| Body, time | 500 | 16px / 23px | 14px / 18px |
| Message | 500 | 16px / 21px | 14px / 18px |
| Mark all | 500 | 16px / 20px | 14px / 18px |

H2–H6 do not appear.

### 2.3 Spacing, Radii and Effects

| Token | Value |
|---|---:|
| Spacing scale | 8, 12, 16, 20, 24, 32px |
| Card radius | 15px |
| Notification row radius | 8px |
| Badge radius | 6px |
| Message radius | 5px |
| Thumbnail radius | 5px |
| Message border | 1px inside |
| Card shadow | X: 0, Y: 10, Blur: 40px, #374763 at 5% |

---

## 3. Component Specifications

### 3.1 Dimensions

| Component | Desktop | Mobile |
|---|---|---|
| Card | 730px wide, approximately 839px tall | Full width, no shadow or radius |
| Header | 670px wide, space between | 343px wide, same layout |
| Count badge | 32 × 25px | 32 × 25px |
| Unread row | 670 × 80px, gap 8px | 343 × 70px or 88px, gap 11–12px |
| Row padding | 16px vertical, 20px horizontal | 16px all around |
| Avatar | 45 × 45px | 39 × 39px |
| Avatar-to-text gap | 19px | 13px |
| Unread dot | 8 × 8px, 8px from text | 8 × 8px |
| Message box | 566 × 97px | 263 × 121px |
| Message padding | 18px / 20px | 16px |
| Message-to-time spacing | 10px below time | 10px below time |
| Picture thumbnail | 45 × 45px, right-aligned | 39 × 39px |

### 3.2 Images

- All images are square (1:1).
- Avatars must fill a circular container.
- Picture thumbnails must fill a rounded-square container.
- Images should maintain their aspect ratio without distortion.

---

## 4. Interaction States

| Element | Default State | Hover State |
|---|---|---|
| Mark all as read | Grey body text | Navy |
| Person name | Strong text | Navy |
| Post title | Grey bold text | Navy |
| Message box | White with border | Pale blue fill, no visible border |
| Thumbnail | No ring | Pale blue ring, approximately 3px |

All interactive elements should display a pointer cursor.

### Accessibility Recommendation

Pressed, focus, and disabled states are not supplied in the screenshots.

Add a visible 2px navy focus ring for keyboard accessibility.

Do not rely exclusively on the red dot to communicate unread status.

---

## 5. Design Inconsistency to Resolve

The **Chess Club** post title in Anna Kim's notification appears navy in the desktop and mobile designs but grey in the active-states screenshot.

Jacob's Chess Club title remains navy in both.

**Recommended decision:** Use navy as the default colour for interactive post titles and grey only where the design explicitly indicates a non-interactive title. Confirm this against the screenshots before implementation.

---

## 6. Page Layout Blueprint

### 6.1 Desktop Layout

**Frame:** 1440 × 991px

- Card position: X = 355px, Y = 63px.
- Card width: 730px.
- Card horizontally centred.
- Header centre approximately 49px below the card top.
- First notification row starts approximately 94px below the card top.
- Card padding: 30px.

### Notification Order

The list contains the following notification sequence:

1. Three unread notification rows.
2. Rizky — includes a message preview; approximately 187px tall.
3. Kimberly — approximately 80px tall.
4. Nathan — approximately 103px tall, with a two-line post title.
5. Anna — approximately 80px tall.

Anna's row meets the bottom edge of the reference card, meaning no bottom padding is visible.

**Implementation assumption:** Add 24–30px of bottom padding for a more balanced layout unless the screenshot requires an exact match.

### 6.2 Mobile Layout

**Frame:** 375 × 901px

- Header centre approximately Y = 37px.
- First notification starts approximately Y = 73px.
- Content uses 16px horizontal margins.
- Rows stack vertically.
- Text wraps naturally.
- Avatar and thumbnail dimensions decrease.
- Thumbnail remains aligned to the right.

---

## 7. Responsive Behaviour

### Observed Behaviour

When moving from desktop to mobile:

- Card treatment disappears.
- Background becomes white.
- Card shadow and rounded corners are removed.
- Typography decreases from 16px to 14px for body content.
- Avatars and thumbnails become smaller.
- Text wraps naturally.
- No content is hidden.
- Thumbnail remains on the right.

### Assumed Breakpoint

Use approximately **768px** as the responsive breakpoint.

| Property | Desktop | Mobile |
|---|---|---|
| Breakpoint | Above 768px | 768px and below |
| Page background | #F9FAFE | #FFFFFF |
| Card width | 100%, max 730px | 100% |
| Card padding | 30px | 16px |
| Card radius | 15px | 0 |
| Card shadow | Visible | None |
| Row gap | 8px | 12px |
| Row content gap | 19px | 13px |
| Avatar | 45px | 39px |
| Thumbnail | 45px | 39px |
| Body text | 16px | 14px |

**Testing requirement:** Test the layout at 320px width to ensure there is no horizontal overflow or overlapping content.

---

## 8. Figma Setup

### 8.1 Frames

Create two primary frames:

- Desktop: 1440 × 991px.
- Mobile: 375 × 901px.

Place the corresponding screenshot underneath each frame:

1. Set screenshot opacity to 50%.
2. Lock the screenshot layer.
3. Trace the layout and components over the reference.

### 8.2 Layout Grid

**Desktop:**
- One centred column.
- Width: 730px.

**Mobile:**
- One stretch column.
- Horizontal margins: 16px.

### 8.3 Auto Layout

**Card**
- Direction: Vertical.
- Desktop width: 730px.
- Mobile width: Fill container.
- Height: Hug contents.
- Desktop padding: 30px.
- Mobile padding: 16px.
- Gap between header and list: approximately 24px.

**Notification List**
- Direction: Vertical.
- Width: Fill container.
- Desktop gap: 8px.
- Mobile gap: 12px.

**Notification Row**
- Direction: Horizontal.
- Alignment: Top.
- Width: Fill container.
- Height: Hug contents.

**Content**
- Direction: Vertical.
- Width: Fill container.
- Text should wrap naturally.
- Keep each sentence in one text layer with mixed styles where required.

**Message Preview**
- Width: Fill container.
- Height: Hug contents.

### 8.4 Constraints

- Card: Centred horizontally and pinned to the top.
- Thumbnail: Pinned to the right.
- Avatar: Fixed dimensions.
- Content: Flexible width.

### 8.5 Components and Variants

Create the following reusable components:

| Component | Variants |
|---|---|
| Notification | State: Unread / Read |
| Notification | Type: Text / Message / Picture |
| Mark All | Default / Hover |
| Message | Default / Hover |
| Thumbnail | Default / Hover |

Use component properties and variants to avoid duplicating designs.

---

## 9. Figma Layer Hierarchy

```text
Page / Desktop-1440
  Card
    Header
      TitleGroup
        Title
        CountBadge
      Button/MarkAll
    NotificationList
      Notification (State, Type)
        Avatar
        Content
          Sentence
          UnreadDot
          Time
          MessagePreview
        Thumbnail
```

For the mobile frame, reuse the same component structure and adjust responsive properties.

---

## 10. Developer Handoff

### 10.1 CSS Specifications

| Part | CSS Values and Behaviour |
|---|---|
| Page | Flex column, centred, 63px top spacing on desktop |
| Card | Width 100%, max-width 730px, padding 30px (mobile 16px) |
| List | Unordered list, flex column, gap 8px (mobile 12px) |
| Row | Flex, align-items: flex-start, gap 19px (mobile 13px) |
| Avatar | Fixed size, flex-shrink: 0, border-radius: 50% |
| Content | Takes remaining width, min-width: 0 |
| Thumbnail | Fixed size, flex-shrink: 0 |
| Desktop units | 16px = 1rem |
| Mobile units | 14px = 0.875rem |

### 10.2 Semantic HTML

Use appropriate HTML elements:

- Use a semantic heading for the page title.
- Use a real button for Mark all as read.
- Use links for clickable names or post titles where appropriate.
- Use an unordered list (`ul`) for notifications.
- Use list items (`li`) for individual notifications.
- Give avatars descriptive alt text when meaningful.
- Use empty alt text for decorative images.

### 10.3 React Implementation

Keep the notifications array as the single source of truth.

Each notification should contain an `unread` boolean property.

Calculate the unread badge count dynamically from the notifications array rather than maintaining a separate count state.

Example data structure:

```javascript
const notifications = [
  {
    id: 1,
    name: "Anna Kim",
    unread: true,
    type: "text",
    time: "1m ago",
  },
  {
    id: 2,
    name: "Jacob Thompson",
    unread: false,
    type: "picture",
    time: "5m ago",
  },
];
```

Calculate the count:

```javascript
const unreadCount = notifications.filter(
  (notification) => notification.unread
).length;
```

The Mark all as read action should update the unread property of every notification to `false`.

---

## 11. Still Missing / To Be Confirmed

The following details cannot be established conclusively from the supplied screenshots:

1. Official font family and font weights.
2. Exact colour values.
3. Original avatar and thumbnail image files.
4. Tablet-specific design.
5. Focus states.
6. Pressed states.
7. Disabled states.
8. Badge appearance when all notifications are read.
9. Behaviour when clicking an individual unread notification.
10. Whether unread notifications change to read automatically after being opened.

These should be treated as implementation decisions rather than confirmed design specifications.

---

## 12. Final Implementation Checklist

### Visual Accuracy
- [ ] Desktop frame matches the 1440 × 991 reference.
- [ ] Mobile frame matches the 375 × 901 reference.
- [ ] Correct typography and font weights.
- [ ] Correct background and text colours.
- [ ] Correct card width, radius, and shadow.
- [ ] Correct avatar and thumbnail sizes.
- [ ] Correct spacing between notification rows.
- [ ] Correct unread background and indicator.
- [ ] Correct text wrapping.

### Responsive Behaviour
- [ ] Card treatment disappears on mobile.
- [ ] Mobile typography scales correctly.
- [ ] Images remain correctly aligned.
- [ ] No horizontal overflow at 320px.
- [ ] All notification content remains visible.

### Interaction and Accessibility
- [ ] Mark all as read works.
- [ ] Unread count updates dynamically.
- [ ] Notification links work where applicable.
- [ ] Hover states match the references.
- [ ] Keyboard focus is visible.
- [ ] Unread status is communicated accessibly.

**Implementation priority:** Match the supplied screenshots first, then implement responsive behaviour and interaction states. Treat assumptions and unresolved details as decisions to verify rather than fixed requirements.
